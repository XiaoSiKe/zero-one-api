package apicompat

import (
	"encoding/json"
	"strings"
)

// appendStreamString changes only how an existing cumulative string is stored.
// Callers still publish its complete value after each delta. A caller-provided
// seed or replacement stays authoritative, including an explicit empty string.
// Builders are never copied or pooled: previously published String snapshots
// remain immutable when the next block starts or an external value replaces it.
func appendStreamString(buffer **strings.Builder, current, delta string) string {
	if delta == "" {
		return current
	}
	if *buffer == nil || (*buffer).String() != current {
		*buffer = &strings.Builder{}
		_, _ = (*buffer).WriteString(current)
	}
	_, _ = (*buffer).WriteString(delta)
	return (*buffer).String()
}

func appendIndexedStreamString(buffers *map[int]*strings.Builder, index int, current, delta string) string {
	if *buffers == nil {
		*buffers = make(map[int]*strings.Builder)
	}
	buffer := (*buffers)[index]
	value := appendStreamString(&buffer, current, delta)
	(*buffers)[index] = buffer
	return value
}

// streamStringBytes keeps matching bytes for APIs that require []byte without
// copying the growing public string on every call. The shared snapshot also
// detects sequentially diverging state copies: a mismatch creates a new buffer
// instead of overwriting another state's accumulated prefix.
type streamStringBytes struct {
	data            []byte
	snapshot        string
	checked         int
	depth           int
	quoted, escaped bool
}

func appendStreamStringBytes(buffer **streamStringBytes, previous, current, delta string) *streamStringBytes {
	if *buffer == nil || (*buffer).snapshot != previous {
		*buffer = &streamStringBytes{data: append([]byte(nil), previous...)}
	}
	(*buffer).data = append((*buffer).data, delta...)
	(*buffer).snapshot = current
	return *buffer
}

// validJSON skips validation of obviously unfinished containers and strings.
// Track only structural bytes across deltas. json.Valid remains authoritative
// for every possible completion, including top-level scalars and invalid JSON.
func (b *streamStringBytes) validJSON() bool {
	for _, c := range b.data[b.checked:] {
		switch {
		case b.escaped:
			b.escaped = false
		case b.quoted && c == '\\':
			b.escaped = true
		case c == '"':
			b.quoted = !b.quoted
		case b.quoted:
			continue
		case c == '{' || c == '[':
			b.depth++
		case c == '}' || c == ']':
			b.depth--
		}
	}
	b.checked = len(b.data)
	return b.depth == 0 && !b.quoted && json.Valid(b.data)
}
