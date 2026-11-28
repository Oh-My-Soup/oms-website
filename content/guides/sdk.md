# Embed an agent in Bun

The SDK lets a Bun program create and control an oms session directly. Use it to subscribe to events, configure tools, and manage conversation state without communicating with a separate process.

## Why this is useful

Choose the SDK when your application needs direct access to the agent's state and lifecycle. Choose RPC instead when your host uses another language or you want a process boundary.

## Example

In a Bun script within a configured source checkout, create a temporary session:

```ts
import { createAgentSession, SessionManager } from '@oh-my-soup/pi-coding-agent';

const { session } = await createAgentSession({
  sessionManager: SessionManager.inMemory(),
});
console.log(session.sessionFile);
await session.dispose();
```

The session has no backing conversation file, so `sessionFile` is undefined. This is useful for short-lived integrations that do not need resume support.

## Keep in mind

An in-memory conversation does not disable other discovery or tool side effects. A model-backed prompt still needs a usable model and provider credentials, or a configured keyless local provider.
