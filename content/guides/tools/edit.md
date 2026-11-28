# Make a focused file change

The `edit` tool changes existing files. Its default hashline format identifies a file snapshot and the lines or code blocks to change, rather than asking the agent to reproduce the entire file.

## Why this is useful

A small correction should not rewrite surrounding code. Snapshot-based edits also give the tool a concrete version to compare against when the file changes between reading and editing.

## Example

For an existing `greet.py` with a greeting function, type this request in oms:

```text
Read greet.py, then use edit to change its greeting from Hello to Hi.
Keep the function's arguments and callers unchanged.
Do not reformat unrelated lines.
```

The agent reads the current file and targets the relevant change instead of overwriting it wholesale.

## Keep in mind

Hashline tags must come from a recent tool result, not be invented or copied from documentation. Other edit modes exist, so the exact patch format can vary with the selected model and settings.
