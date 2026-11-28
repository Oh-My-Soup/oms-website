# Track the work still to do

The `todo` tool maintains a session checklist with pending, active, completed, and blocked tasks. It shows what oms is working on and what remains, with optional phases for larger assignments.

## Why this is useful

A multi-part request can lose a small requirement among the larger changes. A checklist makes each part visible, while blocked items can name the missing dependency instead of looking forgotten.

## Example

Type this request in oms:

```text
Track this work with a todo list:
Read the parser, update the date handling, and add focused tests.
Keep the checklist current and record any blocker by name.
```

oms can update each task as work proceeds. Use `/todo expand` in oms to see the full list, or `/todo collapse` to return to the compact display.

## Keep in mind

A completed checklist entry is a progress record, not proof that tests passed. Initializing a new list replaces the old one; appending preserves the existing tasks.
