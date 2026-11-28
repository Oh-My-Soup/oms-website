# Read the part you need

The `read` tool opens files, directories, documents, images, archives, and web pages through one path. For text, a line selector lets oms focus on a small section instead of loading the entire file.

## Why this is useful

When an error points to a particular line, read the surrounding code first. This keeps unrelated material out of the conversation and gives oms current file content before it proposes an edit.

## Example

Type this request in oms instead of writing tool JSON:

```text
Read src/parser.ts:40-70.
Explain what this section does without editing it.
```

oms reads the selected lines with a little surrounding context. For exact text without line prefixes, the path can end in `:40-70:raw`.

## Keep in mind

A bare code-file read may show a structural summary rather than every line. Omitted sections need an explicit ranged read; repeatedly reading the same bare path does not advance through the file.
