# Query Binary Ninja analysis

The Binary Ninja backend of `disasm` exposes analysis as SQL tables. Oms can inspect functions, instructions, references, and pseudocode, using a live catalog to learn which queries the installed backend supports.

## Why this is useful

When reviewing a binary you built, you may want to focus on one function instead of exporting the entire analysis. Function identifiers let subsequent queries stay tied to the same function even if its name changes.

## Example

With a headless-capable Binary Ninja installation configured, type in oms:

```text
Open my local hello.bndb with disasm's binaryninja backend.
Inspect sql_tables and sql_columns, then find the main function.
Use its function_id to read its pseudocode without modifying anything.
```

You get a focused view of that function using the backend's own schema.

## Keep in mind

These SQL recipes are not portable to IDA or Ghidra. Expensive queries need a function identifier or supported address bounds; adding `LIMIT` alone does not satisfy that requirement.
