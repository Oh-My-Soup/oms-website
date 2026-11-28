# Keep findings, not every detour

The `checkpoint` tool marks a point in the conversation before an investigation. After exploring, the agent uses `rewind` to replace that exploratory context with a report of what matters.

## Why this is useful

Tracing an unfamiliar subsystem can involve many searches and dead ends. A checkpoint lets the session retain the findings without keeping all that exploratory material in its active context.

## Example

With `checkpoint.enabled` enabled in settings, type this request in oms:

```text
Create a checkpoint before investigating how settings are loaded.
Read the relevant code without editing files, then rewind with
a report of the loading order and important file locations.
```

The continuing conversation gets a focused investigation report.

## Keep in mind

This feature is off by default and permits only one active checkpoint. It tracks conversation state, not Git or file contents: rewinding does not undo edits or restore your working tree.
