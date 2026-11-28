# Plan with one model, continue with another

Prewalk hands a session from its starting model to another model once work reaches implementation. It is a one-time switch, off by default, with the `smol` model role as its usual target. The conversation continues rather than starting over.

## Why this is useful

Some tasks need careful investigation up front but become straightforward once the approach is clear. Prewalk lets your initial model handle that investigation and a faster or cheaper configured model continue the bounded implementation.

## Example

From your shell, start a session using your configured `smol` target:

```bash
oms --prewalk-into @smol
```

Give oms the change you want. When the todo gate is satisfied, the first eligible edit or write result triggers a handoff at the completed assistant-turn boundary. The switch does not rewrite your saved model roles.

## Keep in mind

If the target has no usable model or credentials, oms warns and leaves prewalk unarmed. An edit attempt can trigger the handoff even if it fails, so do not use this for work that still needs difficult reasoning throughout implementation.
