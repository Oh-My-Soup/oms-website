# Hand off a long session

`/handoff` asks the current model to write a working summary of the session so far, then replaces the older part of the conversation with that summary. Recent messages are kept as they were. You stay in the same session, so its history and file stay in place.

## Why this is useful

After a long investigation, old tool output can crowd out the working context. A handoff summarizes what matters, such as goals, decisions, and touched files, and frees room to continue without starting a new session.

## Example

Type this into oms when the agent is idle:

```text
/handoff focus on the failing login tests and the fix we agreed on
```

A loader shows `Generating handoff... (esc to cancel)`. When it finishes, the chat shows a compaction divider and the message `Context handed off and compacted in place`. Press Esc while it runs to cancel.

## Keep in mind

- Handoff is refused while a response is streaming or compaction is already running, and needs at least two messages.
- To run it automatically when the context fills up, include `handoff` in `compaction.methodOrder` (it is in the default order).
