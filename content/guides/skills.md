# Reuse instructions with skills

Skills bundle written guidance and supporting files for recurring tasks. oms lists their names and descriptions for the agent, then loads the full instructions when needed instead of placing every skill in every prompt.

## Why this is useful

A team can keep its database review process in one place instead of repeating it in each conversation. A meaningful description helps the agent recognize when that guidance applies.

## Example

If you have a discovered skill named `postgres` and skill commands are enabled, type this into oms:

```text
/skill:postgres Review this query for unnecessary table scans:
SELECT id, email FROM customers WHERE email = 'alex@example.com';
```

oms loads the skill's instructions and passes the query along as the task to apply them to.

## Keep in mind

Conventional skill files live at `skills/<name>/SKILL.md`; deeper nested folders are not scanned recursively. Native OMS skills need a description in their frontmatter.
