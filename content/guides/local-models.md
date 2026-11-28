# Use small models on your machine

The `local` catalog contains on-device models for tasks such as session titles, memory, speech, and dictation. You assign them to model roles rather than replacing your main coding model. Tiny text models use CPU inference by default.

## Why this is useful

Small background jobs do not always need a hosted model. A local role can keep that workload on your machine, while your main conversation continues using the model you already chose.

## Example

Add this to `~/.oms/agent/config.yml` to keep the tiny-model workload local:

```yaml
modelRoles:
  tiny: local/lfm2.5-230m
retry:
  fallbackChains:
    tiny: []
```

The role selects the local model. The empty fallback list prevents this workload from falling back to an online alternative.

## Keep in mind

First use needs model weights downloaded to your cache, so allow disk space and a network connection for setup. An unset fallback list is not the same as an empty one: unset uses the role's built-in alternatives.
