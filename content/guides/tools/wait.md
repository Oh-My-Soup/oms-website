# Wait for work without polling

The `wait` tool pauses oms until a background result, peer message, or steering interrupt arrives. It is for moments when the agent has nothing useful left to do while another operation runs.

## Why this is useful

Repeatedly asking whether a worker has finished clutters the conversation without advancing the task. Waiting lets oms respond when new information arrives, while still allowing you to interrupt or redirect it.

## Example

When oms already has a background worker running, type this request:

```text
Finish any independent work first.
If the worker's report is the only missing piece, use wait.
When it arrives, explain the findings rather than repeatedly checking status.
```

oms can resume on the next relevant event. Results also arrive automatically when it continues doing other work.

## Keep in mind

Wait does not select a particular worker and does not guarantee that every job has finished. If nothing eligible can wake it, it returns immediately rather than sleeping indefinitely.
