# Change matching code structures

The `ast_edit` tool rewrites code by its structure rather than by matching raw text. It first proposes changes so the agent can inspect them before applying or rejecting the rewrite.

## Why this is useful

A repeated function call may span several lines or use different spacing in each file. Structural matching lets you update that pattern without writing a fragile text replacement for every variation.

## Example

Type this request in oms:

```text
In src/widgets, use ast_edit to preview replacing
console.log($VALUE) with logger.info($VALUE).
Show me the proposed changes without applying them.
```

The preview identifies matching calls and shows what each replacement would look like. `$VALUE` captures one complete code node.

## Keep in mind

A preview does not modify files. Applying it is a separate step, and files with syntax errors are skipped, so inspect any reported parse issues before treating the rewrite as complete.
