# Adapt tool schemas to each provider

Each tool tells the model what arguments it takes using a JSON Schema. Providers accept different subsets of JSON Schema, so oms rewrites each tool's schema for the provider it is about to call. For example, OpenAI strict mode needs every property listed as required, while Google rejects some keywords entirely.

## Why this is useful

Without this step, one MCP server or custom tool with an unusual schema could make a whole request fail on one provider while working on another. This page helps contributors and tool authors understand why a schema looks different on the wire and where to fix it.

## Example

Here is how strict mode changes an optional property. The original schema says `limit` may be left out:

```json
{ "type": "object", "properties": { "limit": { "type": "number" } } }
```

For OpenAI strict mode, oms closes the object, lists `limit` as required, and lets it be `null` instead of absent:

```json
{
  "type": "object",
  "properties": { "limit": { "anyOf": [{ "type": "number" }, { "type": "null" }] } },
  "required": ["limit"],
  "additionalProperties": false
}
```

The model can still skip the value by sending `null`, and the provider accepts the schema.

## Keep in mind

- If a schema cannot be made strict safely, such as an open map, oms sends it with `strict: false` instead of guessing.
