# Split independent work between agents

The `task` tool gives separate assignments to subagents, each with its own conversation. oms collects their results and can use specialist agents, selected models, or a smaller set of tools for each assignment.

## Why this is useful

Two unrelated investigations do not need to share every intermediate detail. Clear, separate assignments let workers return focused findings while the main agent keeps track of the overall question.

## Example

Type this request in oms instead of writing tool JSON:

```text
Use two read-only scouts to investigate this project.
One should map configuration loading; the other should map test discovery.
Have each return file paths and a short explanation. Do not edit files.
Combine their findings when both finish.
```

oms can launch the assignments together and bring their reports back into the main conversation.

## Keep in mind

Background execution depends on the async settings. File isolation is a separate feature, not an automatic property of every subagent; workers that edit a shared checkout need non-overlapping assignments.
