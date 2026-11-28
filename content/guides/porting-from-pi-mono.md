# Bring upstream changes into oms

Porting from pi-mono means adapting an upstream change to this repository's packages, runtime, and existing behavior. It is contributor work, not an installation or upgrade step for ordinary oms users.

## Why this is useful

A fix can be correct upstream and still introduce broken imports or duplicate infrastructure here. A focused port preserves the useful change without overwriting the fork's intentional differences.

## Example

When reviewing a port, check package imports against this mapping:

```text
Upstream: @mariozechner/pi-coding-agent
Local:    @oh-my-soup/pi-coding-agent
Upstream: @mariozechner/pi-tui
Local:    @oh-my-soup/pi-tui
```

Apply the relevant mappings throughout the changed code, then follow the destination file's import-extension convention. This keeps the port connected to local workspace packages rather than accidentally depending on upstream ones.

## Keep in mind

The documented sync commit is a historical marker, not a range to reuse blindly. Preserve intentional extension compatibility adapters and existing generated-asset workflows instead of removing them as incidental cleanup.
