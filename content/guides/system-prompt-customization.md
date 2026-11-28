# Add your own standing instructions

You can add instructions to oms's default system prompt or replace its main instruction block. Appending is the simpler choice when you want a small preference without taking over the built-in workflow. Full custom prompts and templates are intended for deeper changes.

## Why this is useful

If you repeatedly ask for the same coding convention, an appended instruction makes it part of the session setup. You keep the existing tool guidance instead of maintaining a complete replacement prompt yourself.

## Example

Start a session from your shell with an extra instruction:

```bash
oms --append-system-prompt "Prefer Bun APIs over Node APIs in this project."
```

oms adds that text while retaining its default prompt. To reuse it across sessions, put the instruction in `~/.oms/agent/APPEND_SYSTEM.md` instead of passing the flag every time.

## Keep in mind

`SYSTEM.md` replaces default workflow and tool-policy text; it is not just an append file. Plain prompt files do not evaluate Handlebars expressions. Append instructions also do not pass to task subagents or advisors.
