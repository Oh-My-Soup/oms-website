# Keep provider requests compatible

Provider requests depend on the endpoint protocol, gateway, model settings, and current request content. This topic helps contributors put a constraint in the layer that owns it instead of adding a broad workaround.

## Why this is useful

Two endpoints can accept similar JSON but disagree about routing fields, output limits, or conversation replay. Identifying the exact difference prevents a fix for one provider from breaking another.

## Example

When reviewing gateway routing, compare these request field locations:

```text
OpenRouter: provider.only and provider.order
Vercel AI Gateway: providerOptions.gateway.only
Vercel AI Gateway: providerOptions.gateway.order
```

The routing preference has the same purpose, but its wire format is different. Keep each mapping with the gateway behavior rather than sharing one request object unchanged.

## Keep in mind

Transport mechanics, such as Codex WebSocket replay, belong in their transport implementation. Recovery must also respect already-visible output and tool calls so it does not duplicate text or execute work twice.
