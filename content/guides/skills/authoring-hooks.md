# React to agent events

Event handlers let you adjust behavior at defined points in a session, such as before tools run or before messages reach the model. For new hooks in normal oms sessions, use `ExtensionAPI`; the standalone `HookAPI` is legacy.

## Why this is useful

An extension may record debug messages that help you diagnose its behavior but are irrelevant to the model. A context handler can leave those messages out of the next model request without rewriting the whole conversation.

## Example

Inside your extension's default factory, register this handler on its `pi` argument:

```ts
pi.on('context', async (event) => {
  const messages = event.messages.filter((message) => {
    return !(message.role === 'custom' && message.customType === 'debug-only');
  });
  return { messages };
});
```

Custom messages tagged `debug-only` are excluded from the context passed onward. Other messages remain unchanged.

## Keep in mind

Context handlers run in order and receive the preceding handler's result. Tool-call hooks do not observe direct Eval browser or computer helper calls, so they are not a complete boundary for every action.
