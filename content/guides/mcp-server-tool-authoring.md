# Understand how MCP tools appear

This guide is for integration authors and operators tracing an MCP server from configuration to a callable tool. oms discovers the server, resolves its connection and authentication, asks for its tools, and exposes them to the agent.

## Why this is useful

When a configured tool is missing, this path helps separate discovery problems from connection failures. A duplicate server definition may be shadowed before any connection is attempted.

## Example

Use this diagnostic trace when a local server named `notes` advertises a tool named `search`:

```text
.oms/mcp.json defines notes
Discovery selects the surviving server definition
MCPManager connects and lists tools
The bridge exposes mcp__notes_search
```

This describes the expected path, not observed output. Check which configuration wins first, then investigate connection or authentication if the server survives discovery.

## Keep in mind

Duplicate names are not merged, and equivalent connections can be deduplicated even under different names. A structurally valid configuration can still fail because its server is unreachable or its credentials are missing.
