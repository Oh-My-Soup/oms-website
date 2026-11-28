# Write your first extension

An extension starts as a TypeScript module with a default factory function. The factory receives `ExtensionAPI`, which lets you register event handlers, slash commands, and tools without changing oms itself.

## Why this is useful

A small session-start notification is an easy first step before adding a larger workflow. It shows that your module is being discovered and that your handler runs when the session is ready.

## Example

Save this as `~/.oms/agent/extensions/hello.ts` for the default profile:

```ts
import type { ExtensionAPI } from '@oh-my-soup/pi-coding-agent';
export default (pi: ExtensionAPI) => {
  pi.on('session_start', async (_event, ctx) => {
    ctx.ui.notify('My extension loaded!', 'info');
  });
};
```

Restart interactive oms. The handler displays a notification when the session starts; no model request is needed to trigger it.

## Keep in mind

Named profiles use their own extension directory. For local development, `oms --extension ./hello.ts` loads a file explicitly. Extensions execute code in the host process, so only load modules you trust.
