# Search past knowledge with Mnemopi

Mnemopi is a memory backend that stores facts and conversation knowledge in local SQLite databases. It recalls relevant memories for a session's first model turn and makes tools available to search, retain, reflect on, and edit remembered information.

## Why this is useful

When you return to a project, a focused reminder can be more useful than a large history dump. Project scoping keeps one repository's decisions separate from unrelated work, while the agent can search for details when needed.

## Example

Add this to `~/.oms/agent/config.yml`:

```yaml
memory:
  backend: mnemopi
mnemopi:
  scoping: per-project
```

This enables Mnemopi with memory scoped to the working directory. In oms, ask: "Recall why we chose the current parser design, and compare that memory with the code."

## Keep in mind

Local database storage does not guarantee local processing; configured models or embedding endpoints may be remote. Recalled text is background information, not an instruction, and deleting a memory does not remove its text from existing session files.
