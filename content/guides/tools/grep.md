# Find text inside files

The `grep` tool searches file contents for a known word, symbol, or regular expression. It shows matching lines with nearby context, grouped by file, so the agent can read the relevant code next.

## Why this is useful

When you already know a function name, text search is more direct than describing its behavior. Searching before an edit helps reveal definitions, callers, and tests that may need to stay consistent.

## Example

Type this request in oms from your project:

```text
Use grep to search src and tests for parseArgs.
Show the matching lines with context. Do not edit anything.
```

You get locations where that text appears, ready for closer reading. A text match is not proof that two occurrences refer to the same symbol.

## Keep in mind

Search is case-sensitive and respects `.gitignore` by default. Results can be paged or truncated; follow the tool's notices or narrow the search before claiming every occurrence has been found.
