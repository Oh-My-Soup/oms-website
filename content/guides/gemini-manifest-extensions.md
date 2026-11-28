# Gemini CLI extension manifests

If a project already has Gemini CLI extensions, oms can discover them. It looks one folder deep in `.gemini/extensions` for `gemini-extension.json` files and records each one as an extension by name. The manifest is treated as metadata only; oms does not run code because it finds one.

## Why this is useful

Teams moving from Gemini CLI can see their existing extensions in oms without rewriting them. This page also explains why an extension does not show up: the file may be invalid JSON, or a native `.oms` extension with the same name may win.

## Example

Create this file in your project at `.gemini/extensions/reviewer/gemini-extension.json`:

```json
{
  "name": "reviewer",
  "description": "Review helpers for this repo"
}
```

oms then lists an extension named `reviewer` from the Gemini source. If you leave out `name`, the folder name is used instead.

## Keep in mind

- Project manifests are read by default, but `~/.gemini/extensions` is only read after you opt in with `enabledProviders` (for example `"gemini"`).
- oms does not validate the `mcpServers`, `tools`, or `context` fields here, and does not turn them into working servers or tools.
