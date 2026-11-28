# Carry lessons into later sessions

Memory lets oms bring useful project knowledge into a new conversation. The local backend builds summaries and lessons from saved sessions, then includes available guidance when a later session starts. Memory is off by default, and other backends offer different storage and search behavior.

## Why this is useful

You should not have to explain the same architectural decision every time you return to a project. Memory can preserve why a previous approach failed or which workflow worked, while the agent checks today's code before acting.

## Example

Add this to `~/.oms/agent/config.yml`:

```yaml
memory:
  backend: local
```

The local pipeline processes eligible saved sessions at startup. Once a summary exists, it can guide later sessions in that project. Inside oms, `/memory view` shows the current backend's injected guidance.

## Keep in mind

Local storage does not mean local inference: extraction and consolidation use configured model roles. Memory may be stale, so current repository evidence and your instructions take priority. The local pipeline skips subagents and unsaved sessions.
