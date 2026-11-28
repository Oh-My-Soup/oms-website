# How slash commands are found

oms discovers file-based slash commands, chooses which definition wins when names collide, and expands their arguments into prompts. This is a guide for command authors troubleshooting a missing command or an unexpected expansion.

## Why this is useful

A project command can override a personal command with the same name. Knowing where discovery and expansion happen helps distinguish that collision from a template problem.

## Example

Create `.oms/commands/explain-file.md` in your project with this content:

```markdown
Explain $1 in plain language, with one example.
```

Then enter this in oms after restarting or using `/reload-plugins`:

```text
/explain-file src/parser.ts
```

oms substitutes `src/parser.ts` for `$1` and sends the expanded prompt to the model.

## Keep in mind

Command directories are not continuously watched. Built-in command names take precedence, and an unknown slash command falls through as ordinary prompt text rather than producing a command-not-found error.
