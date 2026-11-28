# Give oms project instructions

Context files are Markdown files with instructions for the agent, such as coding conventions, test commands, or architecture notes. oms finds them automatically when a session starts and adds them to the agent's context. It reads its own `.oms/AGENTS.md` and also files used by other tools, such as `CLAUDE.md` or `GEMINI.md`.

## Why this is useful

You stop repeating "use bun, not npm" or "run the tests before you finish" in every session. Write it once in the repository, and every session in that project starts with it.

## Example

Create `.oms/AGENTS.md` in your repository:

```markdown
# Project notes

- Use bun for installs and scripts.
- Run `bun test` before calling a change done.
```

The next session you start in that project already knows these rules, with no need to ask the agent to read the file. For short, strict requirements that must stay visible in very long conversations, use `.oms/RULES.md` instead.

## Keep in mind

Only the nearest non-empty `.oms/` folder above your working directory is used, so a nested `packages/api/.oms/AGENTS.md` replaces the root one rather than adding to it.

Task subagents do not receive files named `AGENTS.md`. Put requirements that helpers must follow in `RULES.md`.
