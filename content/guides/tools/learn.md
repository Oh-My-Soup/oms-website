# Save a lesson for next time

The `learn` tool saves a reusable lesson in long-term memory. It can also turn a repeatable procedure into a managed skill, keeping ordinary facts separate from instructions worth using again.

## Why this is useful

After solving a confusing project problem, save the reason behind the fix rather than making the next session rediscover it. A precise lesson is more useful than a transcript of everything you tried.

## Example

Type this request in oms, rather than writing tool JSON:

```text
Save this project lesson with learn:
The preview server must run from the web directory because
its asset paths are relative to that directory.
```

Depending on the backend, oms stores the lesson or queues it for retention.

## Keep in mind

This tool requires `autolearn.enabled` and a supported memory backend; it is off by default. A skill written through `learn` becomes available after a later skill refresh or session.
