# Connect through a pi-native gateway

The `pi-native` transport carries oms's message and tool-call types directly to an auth gateway. It is for clients that already speak pi-ai, not a text format the model must learn or a value for `tools.format`.

## Why this is useful

A containerized oms can use a host gateway that holds provider credentials. The direct transport preserves fields such as tool-call IDs, images, and thinking budgets without translating them through another provider's message format.

## Example

On a provider entry in `models.yml`, configure an existing gateway you control:

```yaml
transport: pi-native
baseUrl: http://gateway.internal:4000
```

Replace the example address with your gateway's address. Requests for that provider go to its `/v1/pi/stream` route, where the gateway resolves upstream credentials.

## Keep in mind

The address must serve an oms auth gateway or compatible service, not an arbitrary model endpoint. Gateway authentication is separate from upstream provider credentials; do not put secrets into shared example configuration.
