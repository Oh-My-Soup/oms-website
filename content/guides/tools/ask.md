# Choose before the agent continues

The `ask` tool lets oms present a question with selectable answers instead of guessing what you want. You can choose an option or type your own response; supported dialogs also accept notes and pasted images.

## Why this is useful

Some decisions belong to you, such as which audience a page should address. A short choice keeps the agent moving without burying that decision in a long conversation.

## Example

Type this request in an interactive oms session:

```text
Before rewriting the introduction, ask me whether it is for
first-time users, returning users, or contributors.
Let me add a note about the audience.
```

You get a question to answer before the rewrite begins.

## Keep in mind

The tool needs a session that can display questions. Timeouts are disabled by default; if configured, an unanswered picker can automatically choose the recommended or first option.
