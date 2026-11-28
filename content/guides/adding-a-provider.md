# Add a built-in model provider

This guide is for contributors who want oms to ship with a new model provider. A provider is mostly declared in two small KDL files: one describes its models and API key variables, and one describes how users log in. Code is only needed when the provider does something the shared engines cannot express.

## Why this is useful

Say your team runs an OpenAI-compatible gateway and wants it in the model list without a custom extension. If the gateway reuses an existing wire API, you can add it with configuration files and a regenerate step instead of new transport code.

## Example

In the repository, create `packages/catalog/src/compat/rules/providers/my-gateway.kdl`:

```kdl
provider "my-gateway" {
    default-model "chat-model"
    env "MY_GATEWAY_API_KEY"
    seed api="openai-completions" base-url="https://gateway.example.com/v1" {
        model "chat-model" name="Gateway Chat" {
            reasoning #false
            input "text"
            cost input=1 output=2 cache-read=0 cache-write=0
            limits context=128000 max-tokens=8192
        }
    }
}
```

Add `auth/my-gateway.kdl` containing `auth "my-gateway" { name "My Gateway" }`, then run `bun run gen:compat` and `bun run gen:models --provider my-gateway` from the repo root. The gateway then appears as a provider that reads its key from `MY_GATEWAY_API_KEY`.

## Keep in mind

- The URL, limits, and prices above are placeholders; use the provider's real values.
- Never edit the generated files by hand, and test login, model listing, and inference against the real endpoint.
