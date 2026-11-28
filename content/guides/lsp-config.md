# Connect language servers

Language servers give oms code-aware help such as diagnostics and symbol information. Common servers are detected automatically when the current directory contains a matching project marker and the server executable is available.

## Why this is useful

You usually do not need a full configuration file. A small override can adjust one server while keeping the built-in setup for every other language in your project.

## Example

To turn on more detailed TypeScript server logging, put this in `.oms/lsp.json`:

```json
{
  "servers": {
    "typescript-language-server": {
      "args": ["--stdio", "--log-level", "4"]
    }
  }
}
```

Then ask oms to reload all language servers with the `lsp` tool. The override changes this server's arguments while inheriting its other built-in fields.

## Keep in mind

Start oms from the project root: startup marker detection does not search parent directories. Configuration does not install a server; its executable must already be available locally or on `PATH`.
