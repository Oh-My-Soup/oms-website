# Find a saved memory

The `recall` tool searches long-term memory using an ordinary question. It returns matching saved information from the active backend, so oms can recover decisions and facts from earlier sessions.

## Why this is useful

When returning to a project, you may remember that a decision was made but not why. Recall gives you the recorded context before you repeat the discussion or accidentally reverse the decision.

## Example

Type this request in oms rather than writing tool JSON:

```text
Recall what we decided about the project's date format.
Show the relevant saved memories before suggesting changes.
```

oms searches the configured memory scope and returns matching entries, or reports that none were found. Recall returns evidence; it does not itself combine the entries into a new conclusion.

## Keep in mind

Recall requires Hindsight or Mnemopi; memory is off by default. Mnemopi entries may be shortened previews, so read the full `memory://<id>` entry before replacing one.
