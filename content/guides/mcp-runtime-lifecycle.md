# When MCP tools become available

oms discovers configured MCP servers, connects to them, and adds their tools to the current session. Interactive startup happens in the background, so a slow server can finish connecting after the session opens. This lifecycle also controls reloads and disconnections.

## Why this is useful

If a newly configured server's tools are missing, you need to distinguish a slow connection from a configuration that has not been reloaded. One server failing does not prevent the others from supplying their tools.

## Example

After editing your MCP configuration, type this command inside oms:

```text
/mcp reload
```

oms disconnects the current MCP servers, discovers configuration again, and refreshes the session's tools without restarting the whole session. Servers that connect later can update the tool list when they finish.

## Keep in mind

- A cached tool listing is not proof that its server is ready; a deferred tool waits for the connection before calling it.
- A connection lost after dispatch leaves the operation's outcome uncertain. oms does not automatically replay that call; check its effect before retrying.
