# Keep exact reference notes

The `notes` tool preserves small pieces of working information separately from conversation summaries. Use it for exact commands, file paths, artifact locations, and confirmed decisions that must survive a long session.

## Why this is useful

A summary can lose the directory or port needed to restart a server. A named note keeps those details together so oms can retrieve and replace them when they change.

## Example

Type this request in oms:

```text
Save a session note named server:
The web server runs from /repo/web with
bun run dev --host 127.0.0.1 --port 5173.
```

The note stays with the session through compaction and supported resume or handoff operations.

## Keep in mind

Never save credentials, access tokens, or private keys. Session notes are not automatically shared project memory; project and issue scopes require an initialized Beads workspace, and memory-only sessions cannot recover notes after process exit.
