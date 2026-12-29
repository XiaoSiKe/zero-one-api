package service

import (
	"fmt"
	"io"
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"
	"time"

	"github.com/Wei-Shaw/sub2api/internal/pkg/apicompat"
	"github.com/gin-gonic/gin"
	"github.com/stretchr/testify/assert"
	"github.com/stretchr/testify/require"
)

// Exercise the four caller interfaces, including the native provider billing
// conversion, rather than reaching into the shared response accumulator.
func TestBufferedAnthropicResponseContract(t *testing.T) {
	type buffer func(*http.Response, *gin.Context) (int, int, error)
	paths := map[string]buffer{
		"gateway-chat": func(resp *http.Response, c *gin.Context) (int, int, error) {
			r, err := (&GatewayService{}).handleCCBufferedFromAnthropic(resp, c, "client-model", "provider-model", nil, time.Now())
			if err != nil {
				return 0, 0, err
			}
			return r.Usage.InputTokens, r.Usage.OutputTokens, nil
		},
		"gateway-responses": func(resp *http.Response, c *gin.Context) (int, int, error) {
			r, err := (&GatewayService{}).handleResponsesBufferedStreamingResponse(resp, c, "client-model", "provider-model", nil, time.Now(), apicompat.ResponsesClientToolMapping{})
			if err != nil {
				return 0, 0, err
			}
			return r.Usage.InputTokens, r.Usage.OutputTokens, nil
		},
		"native-chat": func(resp *http.Response, c *gin.Context) (int, int, error) {
			r, err := (&OpenAIGatewayService{}).handleCCBufferedFromNativeAnthropic(resp, c, "client-model", "billing-model", "provider-model", nil, time.Now())
			if err != nil {
				return 0, 0, err
			}
			return r.Usage.InputTokens - r.Usage.CacheReadInputTokens - r.Usage.CacheCreationInputTokens, r.Usage.OutputTokens, nil
		},
		"native-responses": func(resp *http.Response, c *gin.Context) (int, int, error) {
			r, err := (&OpenAIGatewayService{}).handleResponsesBufferedFromNativeAnthropic(resp, c, "client-model", "billing-model", "provider-model", nil, time.Now(), apicompat.ResponsesClientToolMapping{})
			if err != nil {
				return 0, 0, err
			}
			return r.Usage.InputTokens - r.Usage.CacheReadInputTokens - r.Usage.CacheCreationInputTokens, r.Usage.OutputTokens, nil
		},
	}
	for name, run := range paths {
		for _, index := range []string{"0", "-1", "99", "null"} {
			t.Run(name+"/index="+index, func(t *testing.T) {
				stream := strings.Join([]string{
					`event:message_start`,
					`data:{"type":"message_start","message":{"id":"msg_1","type":"message","role":"assistant","content":[],"model":"provider-model","usage":{"input_tokens":10,"cache_read_input_tokens":4,"cache_creation_input_tokens":2}}}`,
					`event:content_block_start`,
					`data:{"type":"content_block_start","index":0,"content_block":{"type":"text","text":"Hello"}}`,
					`event:content_block_delta`,
					`data:{"type":"content_block_delta","index":` + index + `,"delta":{"type":"text_delta","text":" world"}}`,
					`event:message_delta`,
					`data:{"type":"message_delta","delta":{"stop_reason":"end_turn"},"usage":{"output_tokens":5}}`,
					"",
				}, "\n")
				rec := httptest.NewRecorder()
				c, _ := gin.CreateTestContext(rec)
				resp := &http.Response{Body: io.NopCloser(strings.NewReader(stream)), Header: http.Header{}}
				if !assert.NotPanics(t, func() {
					input, output, err := run(resp, c)
					require.NoError(t, err)
					require.Equal(t, 10, input)
					require.Equal(t, 5, output)
				}) {
					return
				}
				require.Equal(t, http.StatusOK, rec.Code)
				require.Equal(t, "application/json; charset=utf-8", rec.Header().Get("Content-Type"))
				require.Contains(t, rec.Body.String(), "client-model")
				if index == "0" {
					require.Contains(t, rec.Body.String(), "Hello world")
				} else {
					require.Contains(t, rec.Body.String(), "Hello")
					require.NotContains(t, rec.Body.String(), " world")
				}
			})
		}
	}
}

func TestBufferedAnthropicFragmentGrowth(t *testing.T) {
	for _, kind := range []string{"text_delta", "input_json_delta", "thinking_delta", "signature_delta"} {
		t.Run(kind, func(t *testing.T) {
			const count = 512
			delta := bufferedTestDelta(kind)
			allocs := testing.AllocsPerRun(3, func() {
				if n := assembleBufferedTestDeltas(delta, count); n != count*64 {
					t.Fatalf("got %d payload bytes", n)
				}
			})
			// Geometric growth needs only a few dozen allocations for 32 KiB.
			if allocs >= count/2 {
				t.Fatalf("%.0f allocations for %d fragments", allocs, count)
			}
		})
	}
}

func bufferedTestDelta(kind string) apicompat.AnthropicStreamEvent {
	index := 0
	chunk := strings.Repeat("x", 64)
	return apicompat.AnthropicStreamEvent{
		Type: "content_block_delta", Index: &index,
		Delta: &apicompat.AnthropicDelta{Type: kind, Text: chunk, PartialJSON: chunk, Thinking: chunk, Signature: chunk},
	}
}

func assembleBufferedTestDeltas(event apicompat.AnthropicStreamEvent, count int) int {
	var buffer anthropicBufferedResponse
	block := apicompat.AnthropicContentBlock{Type: "text"}
	if event.Delta.Type == "input_json_delta" {
		block.Type = "tool_use"
		block.Input = []byte(`{"query":"`)
	}
	buffer.add(apicompat.AnthropicStreamEvent{Type: "message_start", Message: &apicompat.AnthropicResponse{Content: []apicompat.AnthropicContentBlock{block}}})
	for range count {
		buffer.add(event)
	}
	response, _ := buffer.finish()
	out := response.Content[0]
	return len(out.Text) + len(out.Signature) + len(out.Thinking) + len(out.Input) - len(block.Input)
}

// Allocation traffic is cumulative, not retained heap or process RSS.
func BenchmarkBufferedAnthropicAssembly(b *testing.B) {
	for _, kind := range []string{"text_delta", "input_json_delta"} {
		for _, size := range []int{8 << 10, 32 << 10, 128 << 10} {
			b.Run(fmt.Sprintf("%s/%dKiB", kind, size>>10), func(b *testing.B) {
				event := bufferedTestDelta(kind)
				b.SetBytes(int64(size))
				b.ReportAllocs()
				for b.Loop() {
					if n := assembleBufferedTestDeltas(event, size/64); n != size {
						b.Fatalf("got %d payload bytes", n)
					}
				}
			})
		}
	}
}

func BenchmarkBufferedAnthropicGateway(b *testing.B) {
	for _, count := range []int{128, 512, 2048} {
		b.Run(fmt.Sprintf("tool/%dKiB", count*64>>10), func(b *testing.B) {
			const delta = "event: content_block_delta\ndata: " + `{"type":"content_block_delta","index":0,"delta":{"type":"input_json_delta","partial_json":%q}}` + "\n\n"
			stream := "event: message_start\ndata: " + `{"type":"message_start","message":{"id":"msg_1","role":"assistant","content":[],"usage":{"input_tokens":10}}}` + "\n\n" +
				"event: content_block_start\ndata: " + `{"type":"content_block_start","index":0,"content_block":{"type":"tool_use","id":"t","name":"lookup","input":{}}}` + "\n\n" +
				fmt.Sprintf(delta, `{"query":"`) + strings.Repeat(fmt.Sprintf(delta, strings.Repeat("x", 64)), count) + fmt.Sprintf(delta, `"}`) +
				"event: content_block_stop\ndata: " + `{"type":"content_block_stop","index":0}` + "\n\n" +
				"event: message_delta\ndata: " + `{"type":"message_delta","delta":{"stop_reason":"tool_use"},"usage":{"output_tokens":5}}` + "\n\n" +
				"event: message_stop\ndata: " + `{"type":"message_stop"}` + "\n\n"
			b.ReportAllocs()
			b.SetBytes(int64(count * 64))
			for b.Loop() {
				rec := httptest.NewRecorder()
				ctx, _ := gin.CreateTestContext(rec)
				resp := &http.Response{Body: io.NopCloser(strings.NewReader(stream)), Header: http.Header{}}
				result, err := (&GatewayService{}).handleCCBufferedFromAnthropic(resp, ctx, "client", "provider", nil, time.Now())
				if err != nil || rec.Code != 200 || rec.Body.Len() < count*64 || result.Usage.OutputTokens != 5 {
					b.Fatalf("buffered gateway failed: %v, status %d, bytes %d", err, rec.Code, rec.Body.Len())
				}
			}
		})
	}
}

func TestBufferedAnthropicInterleavedBlocks(t *testing.T) {
	var buffer anthropicBufferedResponse
	start := func() {
		buffer.add(apicompat.AnthropicStreamEvent{Type: "message_start", Message: &apicompat.AnthropicResponse{}})
	}
	add := func(block apicompat.AnthropicContentBlock) {
		buffer.add(apicompat.AnthropicStreamEvent{Type: "content_block_start", ContentBlock: &block})
	}
	send := func(i int, delta apicompat.AnthropicDelta) {
		buffer.add(apicompat.AnthropicStreamEvent{Type: "content_block_delta", Index: &i, Delta: &delta})
	}
	start()
	add(apicompat.AnthropicContentBlock{Type: "text", Text: "初"})
	send(0, apicompat.AnthropicDelta{Type: "text_delta", Text: "始"})
	add(apicompat.AnthropicContentBlock{Type: "thinking", Thinking: "think", Signature: "sig"})
	add(apicompat.AnthropicContentBlock{Type: "tool_use", Input: []byte(" {\n }\t")})
	for _, part := range []string{"{", " \t", "}", `{"a":`, `"{}"}`} {
		send(2, apicompat.AnthropicDelta{Type: "input_json_delta", PartialJSON: part})
	}
	send(1, apicompat.AnthropicDelta{Type: "thinking_delta", Thinking: "ing"})
	send(0, apicompat.AnthropicDelta{Type: "text_delta", Text: "!"})
	send(1, apicompat.AnthropicDelta{Type: "signature_delta", Signature: "nature"})
	got, _ := buffer.finish()
	require.Equal(t, "初始!", got.Content[0].Text)
	require.Equal(t, "thinking", got.Content[1].Thinking)
	require.Equal(t, "signature", got.Content[1].Signature)
	require.Equal(t, `{"a":"{}"}`, string(got.Content[2].Input))
	start()
	add(apicompat.AnthropicContentBlock{Type: "text"})
	send(0, apicompat.AnthropicDelta{Type: "text_delta", Text: "new"})
	next, _ := buffer.finish()
	require.Equal(t, "new", next.Content[0].Text)
	require.Equal(t, "初始!", got.Content[0].Text)
}
