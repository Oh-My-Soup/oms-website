# Add your own commands and tools

Extensions are JavaScript or TypeScript modules that add behavior to oms. One extension can provide slash commands, tools the agent calls, and handlers that react when a session starts or a tool runs.

## Why this is useful

Use an extension when your team needs a repeatable workflow rather than another prompt to copy. A command can expose that workflow directly, while event handlers keep related behavior in the same module.

## Example

Inside an extension's default factory, where `pi` is the `ExtensionAPI`, register this command:

```ts
pi.registerCommand('queue-status', {
  description: 'Show whether messages are waiting',
  handler: async (_args, ctx) => {
    ctx.ui.notify(`Messages waiting: ${ctx.hasPendingMessages()}`, 'info');
  },
});
```

Once the extension is loaded, type `/queue-status` in oms to see whether messages are waiting.

## Keep in mind

Register commands and handlers during loading. Session actions such as sending messages belong inside those handlers, after the runtime is ready.
