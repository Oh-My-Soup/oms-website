# Understand existing hooks

Hooks react to events such as a tool call or session start. In normal oms sessions, JavaScript and TypeScript hook factories run through the extension system; the separate `HookAPI` and `HookRunner` are legacy library interfaces.

## Why this is useful

This distinction matters when an older hook loads but fails on a context method. New integrations should use `ExtensionAPI`, rather than assume the legacy hook context is available.

## Example

Type this request into oms when maintaining a local hook:

```text
Inspect .oms/hooks/pre/audit.ts without changing it.
Check whether its handlers use ExtensionAPI-compatible context methods.
Flag legacy ctx.hasQueuedMessages() calls; the current method is
ctx.hasPendingMessages().
```

You get a focused compatibility review before updating the module.

## Keep in mind

Native discovery scans `hooks/pre/` and `hooks/post/`, not files directly in `hooks/`. The folder name does not register an event: the factory must still call `pi.on(...)`.
