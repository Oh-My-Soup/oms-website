# Hide secrets from model messages

Secret obfuscation replaces recognized credentials in supported conversation text with placeholders before sending it to a model provider. oms restores reversible placeholders in tool arguments before execution, so a tool can still use a credential without showing its value to the model.

## Why this is useful

Logs and tool results sometimes contain tokens or passwords. Obfuscation reduces accidental exposure when those results become part of a conversation, without requiring you to manually scrub every matching value.

## Example

Enable the feature in `~/.oms/agent/config.yml`:

```yaml
secrets:
  enabled: true
```

On session startup, oms collects matching environment values and configured secrets. It also recognizes common credential shapes in conversation content. Add unusual values through a private `secrets.yml` file rather than committing them to your repository.

## Keep in mind

This feature is off by default. It does not redact static system prompts, static tool definitions, or binary payloads, and local display can restore placeholders. It is not a guarantee that every secret is hidden everywhere.
