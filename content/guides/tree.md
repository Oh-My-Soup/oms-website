# Try another conversation branch

The session tree lets you return to an earlier point in the current conversation and continue from there. Different approaches become branches in the same saved session, so you can revisit them without creating a separate session file.

## Why this is useful

If an investigation took the wrong direction, you can return to the useful starting point rather than asking the agent to mentally discard everything that followed. An optional branch summary carries useful discoveries into the next approach.

## Example

Inside oms, open the navigator:

```text
/tree
```

Use `Up` and `Down` to choose an earlier message, then press `Enter` to select it. Type to search when the tree is long. Use `Shift+Enter` when you want to summarize the branch you are leaving and switch without the summary-choice prompt.

## Keep in mind

This navigates conversation history within one session. Use `/fork` when you want a separate saved copy, or `/resume` when you want to open a different session.
