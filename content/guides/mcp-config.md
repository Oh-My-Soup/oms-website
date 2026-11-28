# Connect tools through MCP

MCP connects oms to external servers that provide tools, resources, or prompts. Keep project connections in `.oms/mcp.json`, or use your active profile's user configuration for connections you want across projects.

## Why this is useful

Connect a service once instead of repeatedly copying information between it and the conversation. The guided setup is useful when you know which server you want but do not want to write its configuration by hand.

## Example

Type these commands into oms, completing the setup dialog before continuing:

```text
/mcp add
/mcp reload
/mcp list
```

Choose the server's connection details and project or user scope in the dialog. Reload rediscovers and reconnects servers; the list shows which configuration file each server came from.

## Keep in mind

Valid configuration does not guarantee a reachable server or sufficient permissions. Use `/mcp test <name>` to diagnose a connection, and complete authentication where required. Keep credentials out of committed project configuration.
