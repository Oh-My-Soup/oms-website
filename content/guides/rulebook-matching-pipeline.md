# Understand which rules load

oms discovers rules from several configuration formats, resolves duplicate names, and decides how each rule reaches the agent. Some rules are always included; others are listed for the agent to read when relevant or activated by stream triggers.

## Why this is useful

If a rule seems to disappear after you add another configuration directory, the files may share a name. Discovery uses rule names, not full paths, to identify duplicates.

## Example

For two enabled, discovered files in a project's rule directories, compare:

```text
.oms/rules/style.md    -> rule name: style
.cursor/rules/style.md -> rule name: style
Native provider wins; the Cursor rule is shadowed
```

This explains why changing the Cursor copy might have no effect. Inspect the winning source before debugging the rule's wording.

## Keep in mind

A normal rulebook rule needs a description to appear in its listing. Its file globs are advisory guidance for the agent, not an automatic rule-selection mechanism; stream-triggered rules use a different matching path.
