# Control oms from another program

RPC mode runs oms as a child process that reads and writes one JSON object per line. Your application sends commands through standard input and receives responses and session events through standard output.

## Why this is useful

Use RPC to build a client in Python, Go, or another language without embedding Bun. The process boundary also lets your application own its interface while oms manages the agent session.

## Example

Start the child process with `oms --mode rpc`. After its `ready` frame, send these separate lines to its standard input:

```json
{"id":"protocol-1","type":"negotiate_protocol","protocolVersion":2}
{"id":"state-1","type":"get_state"}
```

Wait for successful negotiation before sending the state request. Responses echo the request IDs, so your client can match each result to its command.

## Keep in mind

This is a custom JSONL protocol, not JSON-RPC 2.0. A version-2 client must handle chunked output; keep reading standard output even after closing standard input so shutdown can finish.
