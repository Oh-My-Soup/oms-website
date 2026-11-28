# Recognize Gemma 4 tool calls

Gemma 4 marks tool calls with special delimiters around a function name and its arguments. oms's `gemma` dialect converts that text into tool requests. This guide is for contributors inspecting model output or diagnosing format selection.

## Why this is useful

Gemma 4 syntax can resemble malformed JSON even when it is correct. Recognizing its string delimiters helps you avoid changing valid output into a format the parser does not expect.

## Example

This illustrative response fragment asks a temperature tool about London:

```text
<|tool_call>call:get_current_temperature{location:<|"|>London<|"|>}<tool_call|>
```

The parser reads `location` as a string. The opening marker has its pipe on the left; the closing marker has it on the right. A complete closing marker is needed before oms emits the call.

## Keep in mind

Gemma 3's Python-like convention is different. If automatic selection chooses `gemma` for a Gemma 3 model without native tools, the source recommends explicitly setting `tools.format` to `gemini`.
