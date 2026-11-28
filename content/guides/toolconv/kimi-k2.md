# Recognize Kimi K2 tool calls

Kimi K2 surrounds a batch of tool requests with dedicated text markers. Each call carries an identifier containing the function name and an index. This guide helps integration authors follow a call from model output to its returned result.

## Why this is useful

Two requests to the same function need distinct results. Kimi's identifiers let you check which request a result belongs to instead of matching only on the function name.

## Example

This illustrative native-format response asks for Beijing's weather:

```text
<|tool_calls_section_begin|><|tool_call_begin|>functions.get_weather:0<|tool_call_argument_begin|>{"city":"Beijing"}<|tool_call_end|><|tool_calls_section_end|>
```

The native result header would be `## Return of functions.get_weather:0`. A second call in that turn uses index `1`; indexing restarts in the next turn.

## Keep in mind

These are protocol fragments, not oms commands. The upstream chat template and oms's prompt-driven converter have different history-rendering behavior; do not assume the entire native conversation envelope is sent by oms.
