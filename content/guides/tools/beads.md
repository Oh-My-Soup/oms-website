# Keep work between sessions

Beads is oms's built-in issue tracker for work that lasts longer than one conversation. It records tasks, blocking dependencies, claims, and project knowledge in a local `.beads` workspace without requiring a separate tracker executable.

## Why this is useful

A feature may need a design decision before implementation can begin. Recording that dependency makes it clear what can proceed now and what should wait, including when another session picks up the project.

## Example

Type this request in oms at your project:

```text
Initialize Beads if needed. Create tasks for agreeing the export
format and implementing the exporter. Make implementation depend
on the format decision, then show the ready work. Do not sync.
```

You get durable tasks and a ready-work list that respects their dependency.

## Keep in mind

Initialization creates local storage. Synchronization is a separate operation that pushes snapshots to a dedicated Git branch; it is not needed for local tracking.
