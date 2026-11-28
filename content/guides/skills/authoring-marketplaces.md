# Share a plugin catalog

A marketplace is a local directory or Git repository with a JSON catalog describing its plugins. You can keep plugin files in that repository or point catalog entries to other supported sources.

## Why this is useful

A team catalog gives colleagues one place to find shared helpers while letting them choose which plugins to install. You can prepare and browse it locally before publishing the repository.

## Example

With your plugin already stored in `plugins/my-plugin`, save this as `.oms-plugin/marketplace.json` at the repository root:

```json
{
  "name": "team-tools",
  "owner": { "name": "Your team" },
  "plugins": [{ "name": "my-plugin", "source": "./plugins/my-plugin" }]
}
```

From the parent directory's oms session, run `/marketplace add ./my-marketplace`, replacing the directory name with yours. Then `/marketplace discover team-tools` browses the catalog.

## Keep in mind

The catalog points to real plugin content; it does not create that content. Relative source paths stay inside the marketplace repository. For Claude Code compatibility, publish the catalog at `.claude-plugin/marketplace.json` instead.
