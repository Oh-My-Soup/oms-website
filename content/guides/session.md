# Understand saved conversations

oms stores file-backed sessions as JSONL records linked into a conversation tree. Each entry can point to a parent, allowing branches to coexist while the active path determines the conversation reconstructed for the model.

## Why this is useful

This matters when writing session tooling or diagnosing why an old message remains on disk but is not part of the current conversation. Reading every record in file order is not the same as following the active branch.

## Example

Use this simplified record relationship when inspecting a local session:

```text
Entry A: parentId is null
Entry B: parentId is A
Entry C: parentId is A
Active leaf C: reconstruct A -> C, not A -> B -> C
```

Following parent links explains which branch contributes to context; compaction and other replay rules can further change what is sent.

## Keep in mind

Current files start with a physical title slot before the logical session header. Session files can reference separately stored blobs, so the JSONL file alone may not contain every image or large payload.
