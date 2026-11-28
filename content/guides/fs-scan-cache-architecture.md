# The file scan cache

Searching a large project starts by walking its directories. oms can keep the result of a recent walk in memory for about a second, so several searches in a row reuse one scan instead of walking the tree again. This page is mainly for contributors who work on the native search code.

## Why this is useful

Typing `@` to mention a file triggers fuzzy file search on every keystroke. Reusing a fresh scan keeps those lookups fast in big repositories. When oms writes, deletes, or renames a file, it clears the matching cache entries so the next search sees the change.

## Example

For a local diagnostic session, run this in a POSIX terminal. It keeps opted-in scans for 500 ms and allows up to 32 cached scans:

```bash
FS_SCAN_CACHE_TTL_MS=500 FS_SCAN_CACHE_MAX_ENTRIES=32 oms
```

Setting `FS_SCAN_CACHE_TTL_MS=0` turns caching off, so every search scans fresh.

## Keep in mind

- The cache lives only in the running process. Not every search uses it: grep scans fresh, while file-mention autocomplete opts in.
- Contributors adding a new way to change files must invalidate the cache afterwards, or searches may miss the new file briefly.
