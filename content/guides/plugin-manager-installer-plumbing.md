# Trace installed plugins

Plugin management connects installed packages to the tools, extensions, and other capabilities oms loads. This topic explains the on-disk records behind that connection, mainly for contributors and people diagnosing plugin problems.

## Why this is useful

An installed package is not necessarily an active plugin. Enablement, project overrides, selected features, and the package manifest can all affect what oms actually loads.

## Example

Run this in your terminal, from the project where the plugin seems missing:

```bash
oms plugin list
```

If a package is listed but its capabilities are absent, inspect its `package.json` for an `oms` or `pi` manifest and check applicable project overrides. The runtime skips packages without either manifest, even though installation and listing can succeed.

## Keep in mind

Enabled project plugins can shadow user plugins with the same package name. For private Git sources, use SSH or a credential helper rather than embedding tokens in URLs that package-manager files may retain.
