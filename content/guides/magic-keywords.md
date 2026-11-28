# Magic keywords

Magic keywords are special words you can put in a prompt to add extra instructions for that one turn. For example, `ultrathink` asks for careful step-by-step reasoning, and `orchestrate` asks the agent to split a large task across parallel helper agents. The editor highlights a keyword when it recognizes it.

## Why this is useful

When a task deserves more care or more parallel work than usual, one word changes how the agent approaches it, without writing a long set of instructions yourself.

## Example

Type a keyword anywhere in a normal oms prompt:

```text
ultrathink about the failure modes before changing this API
orchestrate the migration described in docs/plan.md
```

The keyword stays visible in your message, and the extra instructions apply only to that turn. To turn keywords off from your shell, run `oms config set magicKeywords.enabled false`.

## Keep in mind

Keywords must be lowercase, standalone words. `Ultrathink`, `orchestrated`, and anything inside code blocks or backticks do not trigger.

`orchestrate` needs the `task` tool enabled. With automatic thinking active, `ultrathink` also selects the model's highest supported reasoning effort for that turn.
