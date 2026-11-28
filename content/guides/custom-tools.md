# Give the agent a custom tool

A custom tool is a JavaScript or TypeScript function the agent can call with structured arguments. Its module exports a factory that returns the tool definition, including its name, argument schema, and execution function.

## Why this is useful

Use a tool for a repeatable operation that needs code, such as counting tracked source files. Use a skill for written guidance, or an extension when the same feature also needs commands and event handlers.

## Example

Type this implementation request into oms in your project:

```text
Create .oms/tools/repo-stats.ts with a repo_stats custom tool.
Count tracked TypeScript files using git ls-files.
Return the count as text and structured details.
Handle Git failures and cancellation. The tool must not modify files.
```

The resulting module gives the agent a named operation it can call through the normal tool pipeline.

## Keep in mind

Tool names must not conflict with built-in or already-loaded tools. Restricted sessions require explicit permission for SDK-provided custom tools; adding one does not automatically grant access.
