# Investigate provider-specific behavior

Providers differ in authentication, streaming, usage reporting, and model discovery, even when they accept similar requests. This topic is a troubleshooting map for contributors investigating behavior that appears only with a particular provider.

## Why this is useful

An incorrect-looking token count or duplicated reasoning text may come from a provider's response format rather than the user interface. Looking at that provider's adapter helps you find the relevant normalization instead of changing shared behavior for every model.

## Example

When investigating repeated reasoning text from a MiniMax-compatible stream, distinguish increments from cumulative snapshots:

```text
First reasoning snapshot: Checking
Next reasoning snapshot: Checking the input
Expected new text:        the input
```

The compatibility path tracks cumulative reasoning so earlier text is not appended again. This is a diagnostic illustration, not a captured response.

## Keep in mind

Check the actual endpoint and resolved model policy, not just the model's display name. Authentication and usage paths can differ from inference paths, so keep credentials out of diagnostic examples and shared logs.
