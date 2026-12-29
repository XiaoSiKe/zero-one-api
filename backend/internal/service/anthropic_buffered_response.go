package service

import (
	"encoding/json"
	"strings"

	"github.com/Wei-Shaw/sub2api/internal/pkg/apicompat"
)

// anthropicBufferedResponse owns buffered event assembly. Transport parsing,
// read deadlines and downstream response formats stay with the gateway callers.
type anthropicBufferedResponse struct {
	response *apicompat.AnthropicResponse
	usage    ClaudeUsage
	blocks   map[int]*anthropicBlockBuffer
}

// Keep builders at stable addresses even when Content grows or deltas for
// different blocks interleave. Their strings are immutable prefix snapshots.
type anthropicBlockBuffer struct {
	text, thinking, signature strings.Builder
	input                     rawInputBuffer
}

func appendBufferedString(buf *strings.Builder, initial, delta string) string {
	if delta == "" {
		return initial
	}
	if buf.String() != initial {
		buf.Reset()
		_, _ = buf.WriteString(initial)
	}
	_, _ = buf.WriteString(delta)
	return buf.String()
}

func (b *anthropicBufferedResponse) add(event apicompat.AnthropicStreamEvent) {
	switch event.Type {
	case "message_start":
		if event.Message != nil {
			b.response = event.Message
			b.blocks = nil
			mergeAnthropicUsage(&b.usage, event.Message.Usage)
		}
	case "message_delta":
		if event.Usage != nil {
			mergeAnthropicUsage(&b.usage, *event.Usage)
		}
		if event.Delta != nil && event.Delta.StopReason != "" && b.response != nil {
			b.response.StopReason = apicompat.AnthropicStopReasonPtr(event.Delta.StopReason)
		}
	case "content_block_start":
		if event.ContentBlock != nil && b.response != nil {
			b.response.Content = append(b.response.Content, *event.ContentBlock)
		}
	case "content_block_delta":
		if event.Delta == nil || b.response == nil || event.Index == nil {
			return
		}
		idx := *event.Index
		if idx < 0 || idx >= len(b.response.Content) {
			return
		}
		if b.blocks == nil {
			b.blocks = make(map[int]*anthropicBlockBuffer)
		}
		buf := b.blocks[idx]
		if buf == nil {
			buf = &anthropicBlockBuffer{}
			b.blocks[idx] = buf
		}
		block := &b.response.Content[idx]
		switch event.Delta.Type {
		case "text_delta":
			block.Text = appendBufferedString(&buf.text, block.Text, event.Delta.Text)
		case "thinking_delta":
			block.Thinking = appendBufferedString(&buf.thinking, block.Thinking, event.Delta.Thinking)
		case "signature_delta":
			block.Signature = appendBufferedString(&buf.signature, block.Signature, event.Delta.Signature)
		case "input_json_delta":
			block.Input = buf.input.appendJSON(block.Input, event.Delta.PartialJSON)
		}
	}
}

func (b *anthropicBufferedResponse) finish() (*apicompat.AnthropicResponse, ClaudeUsage) {
	normalizeAnthropicEventUsageForResponses(&apicompat.AnthropicStreamEvent{Message: b.response}, b.usage)
	return b.response, b.usage
}

func mergeAnthropicUsage(dst *ClaudeUsage, src apicompat.AnthropicUsage) {
	if dst == nil {
		return
	}

	cacheReadTokens := max(src.CacheReadInputTokens, 0)
	hasCacheReadTokens := src.CacheReadInputTokensPresent || src.CacheReadInputTokens != 0
	if cacheReadTokens == 0 && (src.CachedTokensPresent || src.CachedTokens != 0) {
		cacheReadTokens = max(src.CachedTokens, 0)
		hasCacheReadTokens = true
	}
	if cacheReadTokens == 0 && src.PromptTokensDetails != nil && (src.PromptTokensDetails.CachedTokensPresent || src.PromptTokensDetails.CachedTokens != 0) {
		cacheReadTokens = max(src.PromptTokensDetails.CachedTokens, 0)
		hasCacheReadTokens = true
	}
	if cacheReadTokens == 0 && src.PromptCacheHitTokens != nil {
		cacheReadTokens = max(*src.PromptCacheHitTokens, 0)
		hasCacheReadTokens = true
	}
	mergeAnthropicCacheCreationUsage(dst, src)

	// Some Anthropic-compatible providers retain OpenAI-style prompt/cache
	// fields. Prefer those authoritative totals or hit/miss buckets over the
	// overloaded input_tokens field. This covers Kimi's changing stream
	// semantics as well as GLM/DeepSeek cache aliases.
	if src.PromptTokens <= 0 && src.PromptCacheHitTokens == nil && src.PromptCacheMissTokens == nil && !dst.promptTotalPresent {
		// Without an authoritative prompt total or miss bucket, input_tokens is
		// provider-specific: it may already be the uncached bucket, or it may be
		// a total from an earlier event. Do not infer a subtraction merely because
		// a later event contains cache buckets; that would corrupt providers whose
		// stream uses independent input and cache fields.
		if src.InputTokens > 0 {
			dst.InputTokens = src.InputTokens
		}
	}
	if hasCacheReadTokens && (cacheReadTokens > 0 || dst.CacheReadInputTokens <= 0) {
		dst.CacheReadInputTokens = cacheReadTokens
	}
	normalizeAnthropicPromptTotal(dst, src.PromptTokens, src.PromptCacheMissTokens)
	if src.OutputTokens > 0 {
		dst.OutputTokens = src.OutputTokens
	}
	if src.OutputTokensDetails != nil {
		dst.thinkingTokens = src.OutputTokensDetails.ThinkingTokens
		dst.thinkingTokensPresent = true
	}
}

// A tool input may start with an empty object placeholder. Inspect only new
// bytes, including for split braces and arbitrarily long whitespace prefixes.
type rawInputBuffer struct {
	started bool
	prefix  uint8
}

const (
	beforeObject uint8 = iota
	openObject
	emptyObject
	nonEmptyInput
)

func (b *rawInputBuffer) scan(data []byte) {
	for _, c := range data {
		if b.prefix == nonEmptyInput {
			return
		}
		switch {
		case c == ' ' || c == '\t' || c == '\r' || c == '\n':
		case b.prefix == beforeObject && c == '{':
			b.prefix = openObject
		case b.prefix == openObject && c == '}':
			b.prefix = emptyObject
		default:
			b.prefix = nonEmptyInput
		}
	}
}

func (b *rawInputBuffer) appendJSON(input json.RawMessage, fragment string) json.RawMessage {
	if !b.started {
		b.started = true
		b.scan(input)
		// The initial slice belongs to the start event. Never reuse its capacity.
		input = input[:len(input):len(input)]
	}
	if b.prefix == emptyObject {
		input = nil
		b.prefix = beforeObject
	}
	start := len(input)
	input = append(input, fragment...)
	b.scan(input[start:])
	return input
}
