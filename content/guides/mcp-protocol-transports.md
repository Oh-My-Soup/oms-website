# How MCP messages travel

MCP lets oms talk to external tool servers. The protocol defines messages such as "list tools"; the transport carries them through a local process or an HTTP connection. This page helps server authors and contributors diagnose that boundary.

## Why this is useful

A server can start successfully but still fail before its tools appear. Knowing the handshake order helps you check whether initialization, message delivery, or tool discovery is failing, rather than treating every failure as a broken tool.

## Example

Compare your local test server's trace with this expected sequence, not a shell command:

```text
oms -> server: initialize
server -> oms: initialization result
oms -> server: notifications/initialized
oms -> server: tools/list
```

The server's initialization result establishes the protocol version before ordinary calls begin. With a local stdio server, each message is one JSON object followed by a newline.

## Keep in mind

- Config type `http` means Streamable HTTP; `sse` selects the older HTTP+SSE transport.
- A local timeout or cancellation does not prove the server stopped working. Check the operation's effect before repeating it.
