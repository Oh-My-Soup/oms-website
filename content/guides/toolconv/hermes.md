# Recognize Hermes tool calls

Hermes wraps a small JSON object in `tool_call` tags. The object names the function and supplies its arguments. This guide helps integration authors distinguish the shared call syntax from the different result formats used by Hermes, Qwen, and oms.

## Why this is useful

A call may look correct while replayed results use the wrong wrapper. Checking both sides matters when moving an integration between classic Hermes templates and oms's own text converter.

## Example

This illustrative response fragment requests stock data:

```text
<tool_call>
{"name":"get_stock_fundamentals","arguments":{"symbol":"TSLA"}}
</tool_call>
```

The parser gets an argument object directly. Do not turn `arguments` into a quoted JSON string at this text-format boundary.

## Keep in mind

Classic Hermes results include a `name` and `content` object. oms's `hermes` renderer instead puts bare result text inside `tool_response` tags. The call syntax has no unique call ID, so result order still matters.
