# Continue with a fresh context

The experimental `new_context` tool requests a fresh context window for the current session. It carries forward the working notebook and recent messages while keeping the original conversation recoverable in the journal.

## Why this is useful

A long investigation can fill the conversation with details that no longer matter. A fresh window lets oms continue from a compact record of the goal, evidence, and next steps without starting a separate session.

## Example

After enabling Notes-backed context windows under `/settings`, Context, Compaction, type this in oms:

```text
Save the current goal, confirmed findings, and remaining work
with context_notes. Then request a fresh context with new_context.
```

oms requests the transition for its maintenance cycle before the next model request.

## Keep in mind

The feature is off by default and needs `context_notes`, `new_context`, `read`, and `grep` active. An acknowledgement means the transition was requested, not proof that it committed; the request can bypass the Auto-Compact toggle.
