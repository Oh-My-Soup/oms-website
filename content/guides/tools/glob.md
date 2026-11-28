# Find files by name

The `glob` tool finds paths that match a filename pattern. It returns files and directories, not matches inside their contents, making it a useful first step when you know how a file is named.

## Why this is useful

If you need the tests for a feature but do not know which subdirectory contains them, a filename pattern narrows the search without opening unrelated source files.

## Example

Type this request in oms from your project:

```text
Use glob to list src/**/*.test.ts.
Show me the matching paths without reading or changing the files.
```

You get TypeScript test paths under `src`, including nested directories. The `**` part means the pattern can cross directory levels; `src/*.test.ts` would only match direct children.

## Keep in mind

Search respects `.gitignore` by default. Results are capped at 200 paths, and a timeout can return a partial list; narrow the directory if you need a complete inventory.
