# Share authentication through a gateway

The auth broker stores credentials and refreshes OAuth logins centrally. The auth gateway forwards model requests using those credentials, so its clients do not receive provider tokens. This setup is for people operating shared authentication across machines or containers.

## Why this is useful

A development container can use a model without holding your provider credentials. The broker also gives you one place to manage refreshes instead of maintaining separate logins on every client.

## Example

From a shell on a client already configured to use your broker, check its health:

```bash
oms auth-broker status
```

This contacts the configured remote broker to check that it is reachable. It is a diagnostic step, not a command that creates a broker or configures a gateway.

## Keep in mind

Direct broker clients are trusted: snapshots expose access tokens and API keys, though not real OAuth refresh tokens. Use gateway clients when tokens must stay off client machines.

Keep bearer authentication enabled and protect remote transport with TLS or a trusted private network.
