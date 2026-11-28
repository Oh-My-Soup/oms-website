# Carry notes into the next context

The experimental `context_notes` tool keeps a small notebook for the current conversation branch. Oms can use it to preserve essential facts when its active context rolls over, and the notes also survive resuming the session from disk.

## Why this is useful

A long investigation can outgrow the context the model can keep at once. Recording confirmed findings and the next step helps it continue without reconstructing every earlier search.

## Example

Enable "Notes-backed context windows (experimental)" under `/settings`, Context, Compaction. Then type this request in oms:

```text
Read the current context notebook. Update it to retain our confirmed
findings, relevant file paths, and next step from this investigation.
Preserve still-relevant notes and omit secrets.
```

The updated notebook becomes part of later experimental context reconstruction.

## Keep in mind

Writes replace the whole notebook rather than append to it. The limit is 16,384 UTF-8 bytes, and notes belong to this branch, not every project session.
