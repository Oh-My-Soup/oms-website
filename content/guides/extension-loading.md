# How oms loads extensions

Extensions are TypeScript or JavaScript files that add commands, tools, or event handlers to oms. At startup, oms collects them from your user and project `.oms/extensions` folders, installed plugins, and any paths you list in settings or pass on the command line. It then loads each one in order.

## Why this is useful

You might keep a safety check in your user folder and a project-specific lint gate in the repository. Knowing where oms looks, and in what order, tells you where to put each file and why a module you expected did not load. A broken extension reports an error without stopping the others.

## Example

Add an extension path in your global settings file, `~/.oms/agent/config.yml`:

```yaml
extensions:
  - ~/my-exts/safety.ts
disabledExtensions:
  - extension-module:foo
```

oms loads `safety.ts` on the next start and skips the auto-discovered module named `foo`. To start once with only extensions you name explicitly, run `oms --no-extensions -e ~/my-exts/safety.ts` in your terminal.

## Keep in mind

- Extensions are not sandboxed: they run in the same process with the same access as oms itself, so only load code you trust.
- Turning on an extension that was not loaded at startup requires restarting oms.
