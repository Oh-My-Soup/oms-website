# Find code by its shape

The `ast_grep` tool searches parsed code structures. It can find matching calls or expressions even when their spacing and line breaks differ, and it does not edit the files.

## Why this is useful

Before changing a common call pattern, you need to know where it appears. Structural search is useful when a text search produces too much noise or misses multiline code.

## Example

With `astGrep.enabled` enabled in settings, type this request in oms:

```text
Use ast_grep to find console.log($VALUE) calls in src/widgets.
Show the matching locations and captured arguments.
Do not change any files.
```

You get matching code locations, with `$VALUE` standing for one complete code node rather than an arbitrary text fragment.

## Keep in mind

This optional tool is off by default. Parse warnings can mean some files were not searched successfully; an empty result is not proof that the pattern is absent.
