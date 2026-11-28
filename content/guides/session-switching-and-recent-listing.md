# Find and reopen a session

oms can reopen a saved conversation through a session picker, an explicit resume target, or the most recent session associated with your terminal and project. These paths help you return to work without starting a new transcript.

## Why this is useful

When several projects or terminal tabs are active, the newest session on disk may not be the one you want. The picker lets you choose deliberately instead of relying on recent-session selection.

## Example

Run this in your terminal:

```bash
oms --resume
```

The picker starts with sessions from the current folder. Type to search, press Tab to switch to all projects, and press Enter to reopen the selected conversation. Press Esc to leave without selecting one.

## Keep in mind

Resuming a session from another project switches to its recorded working directory and reloads project-scoped settings. `oms --continue` instead prefers a valid terminal breadcrumb before falling back to the newest non-empty session for the current directory.
