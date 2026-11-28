# Find the companion tools

The repository includes more than the chat interface: usage dashboards, browser integration, local memory tools, and benchmark runners. The package index points to features people can run directly, rather than internal implementation libraries.

## Why this is useful

Start here when you need a specific companion feature but do not know which package owns it. For example, you can inspect your recorded model usage without building your own report from session files.

## Example

Run these separately in your terminal:

```bash
oms stats --summary
oms stats --json
```

The first prints a console summary; the second prints JSON and exits. Both finish ingesting session logs and updating aggregates before printing, using the active profile's session data.

## Keep in mind

Package READMEs own their setup requirements and flags; a package listed here is not necessarily included as a standalone command in your installation. The stats feature writes a local aggregate database, and its frustration judging can make model calls.
