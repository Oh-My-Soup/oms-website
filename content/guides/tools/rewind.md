# Keep findings, drop exploration

The `rewind` tool ends an active checkpoint by replacing exploratory conversation context with a concise report. It keeps the findings available while moving the detailed investigation out of the active branch.

## Why this is useful

A broad search can produce many dead ends and large tool outputs. Rewinding lets oms continue with the useful conclusions instead of carrying all of that material into the next task.

## Example

With checkpoint support enabled, type this request in oms:

```text
Create a checkpoint, then inspect how the local parser handles dates.
Do not change files. When finished, rewind with a report containing
the relevant file paths, confirmed behavior, and unanswered questions.
```

At the end of the turn, oms can replace the exploration with that report. The earlier entries remain in persisted session history.

## Keep in mind

`checkpoint.enabled` is off by default. Rewind requires an active checkpoint and changes conversation context only: it does not undo file edits, Git changes, or running processes.
