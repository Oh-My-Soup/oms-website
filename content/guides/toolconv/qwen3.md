# Recognize Qwen3 tool calls

Qwen3 uses the Hermes-style call shape: a JSON object inside `tool_call` tags. Its reference chat template returns tool outputs inside user turns, which differs from classic Hermes's dedicated tool turns.

## Why this is useful

An integration can parse the call correctly but still replay its answer incorrectly. Knowing the result envelope helps diagnose a model that repeats a request instead of using the data it received.

## Example

This illustrative model-response fragment requests a temperature reading:

```text
<tool_call>
{"name":"get_current_temperature","arguments":{"location":"London","unit":"celsius"}}
</tool_call>
```

The parser extracts the function name and nested argument object. In the reference template, its actual result goes inside `tool_response` tags in the next user turn, without repeating the function name.

## Keep in mind

Return results in call order: this text format has no call IDs. The documented reference template is not a promise about every later Qwen deployment, and oms's own converter does not execute that template.
