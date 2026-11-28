# Connect a model provider

A provider is the service or local engine that runs your model, such as Anthropic, OpenAI, or Ollama. Models belong to providers, so a selector such as `anthropic/claude-opus-4-6` names both the backend and the model you want.

## Why this is useful

Signing in connects oms to an account you can use for coding. Keeping provider and model names separate also helps explain why one model works while another asks for credentials.

## Example

From your shell, start the login flow for Anthropic:

```bash
oms login anthropic
```

Follow the prompts to finish authentication. The login is saved to the active credential store, and oms refreshes that provider's model catalog. Inside an existing oms session, `/login anthropic` starts the same flow.

## Keep in mind

Logins are provider-specific: signing into Anthropic does not sign you into OpenAI. A provider in `disabledProviders` stays unavailable even when it has valid credentials.
