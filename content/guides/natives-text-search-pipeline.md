# Follow a native search

The native search layer connects JavaScript search requests to Rust file walking, matching, and result collection. It also supports in-memory searches and syntax-aware code matching. This topic helps contributors understand how results reach oms.

## Why this is useful

If a search misses text in a large file, the cause may be a deliberate read limit rather than a broken pattern. Understanding the pipeline also prevents investigating the directory cache for an operation that does not use it.

## Example

For a directory search that misses a known match, follow this diagnostic path:

```text
Check directory filters and ignored files
Check whether the file exceeds 4 MiB
Check whether the match is inside its leading 4 MiB
```

Native filesystem grep searches only the leading window of oversized files, so text farther into the file may not appear.

## Keep in mind

Filesystem grep does not use the shared scan cache. `glob` and `fuzzyFind` can use that cache, but cache use defaults to off for both APIs.
