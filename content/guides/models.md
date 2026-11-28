# Choose a model

oms combines its bundled model catalog with discovered models and your custom definitions. You can select a model for a session or assign different models to jobs such as planning and quick tasks. Custom endpoints and model overrides live in `~/.oms/agent/models.yml` for the default profile.

## Why this is useful

You do not need to remember every model identifier. Search the models available to your setup before choosing one, or configure an endpoint that your team already uses.

## Example

Run these commands in your shell:

```bash
oms models
oms models find sonnet
```

The first command lists available chat models grouped by provider. The second narrows the list by provider, model ID, or display name. Use the listed selector when choosing your model.

## Keep in mind

Being listed as available means authentication is configured, not that the credential has been tested. Model limits in configuration also cannot raise a provider's actual limits.
