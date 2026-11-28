# Find and install plugins

A marketplace is a catalog of plugins you can add to oms. Plugins can supply skills, commands, tools, and service connections, so you can reuse a package rather than configure each piece by hand.

## Why this is useful

Browse a team's catalog when several projects need the same helpers. You can inspect what is available before choosing a plugin, then install it for your user or just the current project.

## Example

Type these commands into the interactive oms session:

```text
/marketplace add anthropics/claude-plugins-official
/marketplace discover claude-plugins-official
/marketplace installed
```

This adds the catalog, lets you browse its plugins, and lists what you already have installed. Adding a catalog is not the same as installing every plugin in it.

## Keep in mind

Install only plugins you trust: packages can include executable code. After installation, `/reload-plugins` refreshes skills, commands, task agents, and MCP servers; newly installed non-MCP tools, hooks, and extension modules need a session restart.
