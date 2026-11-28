# Understand provider compatibility settings

Compatibility settings translate oms requests into the particular message, reasoning, and tool formats a provider accepts. They let shared request code handle differences without treating every OpenAI-compatible endpoint as identical.

## Why this is useful

If a tool request works on one provider but receives an HTTP 400 on another, the model may not be the problem. Contributors can inspect the resolved compatibility policy to see whether the request uses unsupported fields or message shapes.

## Example

For a Mistral Chat Completions integration, inspect this request-shaping trace:

```text
Tool result -> include the tool name
Tool call ID -> normalize to 9 alphanumeric characters
Tool result followed by user -> insert an assistant message
```

These are examples of compatibility rules that adapt shared conversation history to an endpoint's requirements.

## Keep in mind

The built model's resolved settings are authoritative: endpoint detection, catalog rules, and explicit overrides can change baseline behavior. Chat Completions and Responses resolve separate policies, so do not copy a setting's assumed effect between them.
