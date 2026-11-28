# Review actions before they run

Approval mode controls when oms asks before a tool reads files, changes state, or executes code. You can set a session-wide mode and add policies for individual tools. These prompts give you a chance to review an action before it happens.

## Why this is useful

When working in an unfamiliar repository, you may want the agent to inspect code freely but ask before editing files or running commands. Approval mode makes that boundary explicit instead of relying on a reminder in your prompt.

## Example

Start an interactive session from your shell:

```bash
oms --approval-mode always-ask
```

Read-tier tools can proceed, while write and execution actions normally ask for your approval. Explicit tool policies still apply. Use `always-ask-cached` instead if you also want prompts for file reads, with options to remember grants.

## Keep in mind

The default mode is `yolo`, so choose a stricter mode explicitly when you want review. Approval is not a sandbox: an approved command retains its normal filesystem and network access.
