# Watch and steer helper agents

Agent Hub shows the helper agents attached to your current session. You can inspect their activity, read conversations, send guidance, and stop or revive workers. It also finds saved workers when you resume a session.

## Why this is useful

When several helpers are working, the main conversation may not explain why one is stuck. The Hub lets you look at that worker's actual tool activity and correct its direction without interrupting every other worker.

## Example

Use these keys inside an interactive oms session:

```text
Alt+A        Open Agent Hub
Up / Down    Select a helper
Enter        Open its conversation
```

Type a message in the helper's editor to steer a running turn or give an idle worker another task. With an empty editor, press `Esc` to return to the main session.

## Keep in mind

Opening a parked or killed helper revives it. Advisor rows are different: their transcripts are read-only, and they cannot be messaged, revived, or killed from the Hub.
