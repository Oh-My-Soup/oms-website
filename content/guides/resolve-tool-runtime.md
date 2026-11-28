# Understand pending preview decisions

Pending previews are applied or discarded through internal `xd://` devices carried by the `write` tool. There is no separate `resolve` tool. This topic is for contributors building preview-producing tools or investigating approval flows.

## Why this is useful

A tool may prepare a change before committing it. Knowing how that pending action is finalized helps you distinguish a staged preview from a completed modification and avoid applying the same action twice.

## Example

For a pending preview that should be discarded, the internal flow is:

```text
Preview enters the session's pending queue
write to xd://reject with a plain-text reason
The pending preview is consumed once
```

This is a runtime trace, not a filesystem operation or a command to paste into a shell. The rejection device calls the queued preview's discard handler.

## Keep in mind

An apply failure re-registers the preview so it can be handled again. Restricted SDK hosts must provide both the session queue and the required write transport; device access is not necessarily general filesystem-write permission.
