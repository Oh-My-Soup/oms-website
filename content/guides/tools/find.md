# Find code by what it does

The `find` tool takes a plain-language description and returns likely implementing files and line ranges, ranked by relevance. It is for questions where you know the behavior but not the filename or symbol.

## Why this is useful

In an unfamiliar repository, guessing names can lead to repeated empty searches. Describing the behavior gives you candidate locations to read before deciding where a change belongs.

## Example

Run this from your project's terminal:

```bash
oms find "where settings are loaded and merged" src
```

You get ranked locations and excerpts to investigate, rather than a promise that every matching implementation was found.

## Keep in mind

Search uses the configured judge model, so code passages may be sent to its provider and incur usage. In sessions, automatic availability depends on that model; weak scores or failed judgments are not evidence that the behavior is absent. Use `grep` for a known symbol.
