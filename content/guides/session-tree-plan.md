# How session branches work

A session keeps its history as a tree. oms changes the active position when you rewind, then adds new messages from there without deleting the abandoned branch. This guide is useful for contributors working on navigation or session extensions.

## Why this is useful

If an earlier prompt needs another approach, you can return to it without losing the first attempt. Understanding the active position also explains why the model sees one branch rather than every message in the session file.

## Example

In oms, open the tree selector:

```text
/tree
```

Select an earlier user message. oms moves to its parent and restores that message's draft and images to the editor. Sending a revised prompt starts another branch in the same session file.

## Keep in mind

The `/branch` command also navigates within the current file. The extension API named `branch(entryId)` is different: it creates a separate session.
