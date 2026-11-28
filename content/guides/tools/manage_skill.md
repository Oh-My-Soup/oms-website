# Keep a reusable procedure

The `manage_skill` tool creates, updates, or deletes managed skills: saved instructions that oms can discover when a matching task comes up. They live separately from skills you maintain yourself.

## Why this is useful

A recurring review procedure should not need to be explained in every conversation. Save it as a skill when the steps are stable enough to reuse, rather than storing a one-off task as permanent guidance.

## Example

Type this request in oms instead of writing tool JSON:

```text
Create a managed skill named release-notes-review.
Use it when reviewing release notes.
Its procedure: compare the notes with the supplied change list,
flag missing user-visible changes, and report unclear wording.
```

oms writes the skill and refreshes the active skill list when the session supports refresh.

## Keep in mind

`autolearn.enabled` must be on; it defaults to off. Managed skills never override authored skills with the same name, and this tool does not edit those authored files.
