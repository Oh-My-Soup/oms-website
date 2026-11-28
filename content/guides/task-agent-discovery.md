# Choose the right helper agent

oms discovers helper definitions from project files, user files, extensions, and its bundled agents. Each definition describes the helper's job and can select a model or model role. Project definitions take precedence over same-named user and bundled definitions.

## Why this is useful

A code review and a mechanical edit need different instructions. Named helpers let you reuse those instructions, while model roles let you change the model without rewriting each helper definition.

## Example

Type this request into oms, rather than constructing a JSON tool call:

```text
Ask the reviewer agent to review the current change.
Report concrete correctness findings without editing files.
```

oms can dispatch the named helper through its task tool. Press `Alt+A` to inspect the running helper's activity and conversation. Use `/agents` to manage definitions and model overrides instead of viewing live work.

## Keep in mind

Put custom definitions in `.oms/agents/*.md` or `~/.oms/agent/agents/*.md`. Direct `.claude/agents` files are not loaded as OMS task definitions. Available tools and spawn restrictions still limit what a helper can do.
