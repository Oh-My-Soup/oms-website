# Correct an old memory

The `memory_edit` tool updates, invalidates, or deletes saved Mnemopi memories by their IDs. It lets oms correct outdated information instead of continuing to reuse it in future work.

## Why this is useful

A saved development command can become wrong after a project changes. Updating the original memory avoids leaving contradictory instructions behind; invalidating it is useful when the old history still matters.

## Example

Type this request in oms:

```text
Recall the saved preview-server command.
Read its full memory:// entry before changing anything.
If it is editable working memory, replace the old command
with the confirmed command: bun run preview.
```

oms can use the recalled ID to update the complete entry, not just its shortened search preview.

## Keep in mind

This tool is available only with Mnemopi. Facts are read-only; updates and permanent deletion apply only to working memory, while invalidation also supports episodic memories.
