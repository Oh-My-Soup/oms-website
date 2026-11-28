# Recognize DeepSeek tool calls

DeepSeek uses distinctive text markers around tool calls. This guide focuses on the V3.1 format used by oms's `deepseek` dialect, where a named call contains ordinary JSON arguments inside a batch wrapper.

## Why this is useful

If a local model prints a call instead of executing it, check that its template and parser agree on the format. Older DeepSeek versions use a different argument layout, so a familiar-looking marker alone is not enough.

## Example

Compare a captured V3.1 response with this illustrative call, not a shell command:

```text
<｜tool▁calls▁begin｜><｜tool▁call▁begin｜>get_weather<｜tool▁sep｜>{"location":"London"}<｜tool▁call▁end｜><｜tool▁calls▁end｜>
```

The parser should identify `get_weather` and its location argument. V3.1 arguments are not wrapped in a JSON code fence.

## Keep in mind

Copy the marker characters exactly: their fullwidth pipes and word separators are not ASCII substitutes. The V3.1 model's documented tool-calling mode is non-thinking.
