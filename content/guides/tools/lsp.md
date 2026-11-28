# Ask the language server

The `lsp` tool gives oms the code knowledge used by editors: definitions, references, types, diagnostics, and renames. It asks a language server rather than treating every matching word as the same symbol.

## Why this is useful

Before renaming a function, find its actual callers and preview the affected files. This helps distinguish references from unrelated names or text in comments.

## Example

Type this request in oms, using a file and symbol from your project:

```text
Find references to parseArgs in src/cli.ts at line 42 with lsp.
Preview renaming that symbol to parseCliArgs.
Do not apply the rename yet.
```

oms can show reference locations and the server's proposed edits without changing your files.

## Keep in mind

The project needs a matching, installed language server. Rename operations apply by default at the tool level, so a preview must use `apply: false`; available operations also depend on session permissions.
