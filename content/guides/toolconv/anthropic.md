# Read Claude tool messages

Claude's native Messages API represents tool calls and results as structured content blocks. This guide helps adapter authors read those exchanges without confusing them with oms's separate, prompt-driven `anthropic` XML format.

## Why this is useful

A rejected follow-up request often means a tool result has the wrong ID or message position. Checking the content blocks is more useful than looking for XML tags in a native API response.

## Example

These illustrative blocks belong to an assistant message and the immediately following user message, respectively:

```json
{"type":"tool_use","id":"toolu_example","name":"get_weather","input":{"location":"London"}}
```

```json
{"type":"tool_result","tool_use_id":"toolu_example","content":"Cloudy"}
```

The matching IDs connect the result to the call. In a real exchange, the application supplies the actual tool output rather than inventing it.

## Keep in mind

Put result blocks before other content in that user message, and answer every call. Preserve thinking blocks and their replay metadata when continuing a thinking/tool turn.
