# Run commands from the conversation

The `bash` tool lets oms run commands in your project and read their output. It supports ordinary finite commands, interactive local programs, and named services such as a development server.

## Why this is useful

When a change needs a build or a local server, the agent can run the command and use the actual result rather than asking you to copy terminal output back into chat.

## Example

If Python is installed, type this request in oms from a directory you intend to serve:

```text
Run python3 -m http.server 8765 --bind 127.0.0.1 as a named service called preview.
Wait until port 8765 is ready, then tell me its status.
```

Oms starts the server and reports readiness or the reason it could not start.

## Keep in mind

Commands can change files and start network listeners; approval policy still applies. Prefer dedicated read, search, and edit tools for file work instead of shell substitutes.
