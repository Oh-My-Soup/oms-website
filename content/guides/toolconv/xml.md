# Read generic XML tool calls

oms's `xml` dialect lets a model request tools through named `invoke` elements in ordinary response text. oms converts those elements into tool calls and returns ordered `tool_response` blocks in a user message.

## Why this is useful

This format is useful when an integration explicitly requires XML-like calls rather than a provider's structured tool API. It also gives contributors a recognizable shape to look for when a call is being printed instead of parsed.

## Example

This illustrative response fragment requests read-only access to a local file:

```text
<invoke name="read"><parameter name="path">src/main.ts</parameter></invoke>
```

The parser extracts the tool name and path. The tool supplies the real file contents; the model should not fabricate a `tool_response` block.

## Keep in mind

This is delimiter-matched text, not a general XML document. Parameter bodies are literal, and `</parameter>` closes the value. Results carry neither names nor IDs, so their order must match the calls.
