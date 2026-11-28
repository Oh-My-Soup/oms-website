# Reuse an IDA analysis database

The `ida` tool opens IDA Pro databases that oms agents in the same project can share. It supports analysis annotations and Python scripting, while `read` provides views of the binary, functions, and references.

## Why this is useful

Inspecting the same local binary across several tasks should not require starting a separate analysis each time. A shared database lets the agents work from the same analyzed program and saved annotations.

## Example

With a local IDA Pro installation that includes idalib configured, type in oms:

```text
Open my local hello-world binary with ida.
Use read to show its overview and function list.
Do not rename symbols, add comments, or run Python scripts.
```

You get an overview without executing the binary. Oms analyzes a copy of the executable rather than modifying the original.

## Keep in mind

Existing `.i64` and `.idb` databases open in place. Database edits are shared and can autosave, so use a disposable copy when experimenting with annotations or scripts.
