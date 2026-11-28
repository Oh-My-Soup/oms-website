# Understand automatic retries

oms can retry temporary provider failures, such as rate limits or interrupted connections. This recovery path is separate from compaction, which handles a conversation that has outgrown the model's context window.

## Why this is useful

When oms pauses after a provider error, it may be waiting before another attempt rather than stuck. Understanding that pause helps you decide whether to wait or cancel without sending the same request again yourself.

## Example

In an interactive oms session, a retry follows this sequence:

```text
Temporary provider failure
Retry countdown appears with the attempt number
Wait for the retry, or press Esc to cancel it
```

The countdown shows that recovery is active. With default settings, local delays start around half a second and increase, although provider-supplied timing can require a longer wait.

## Keep in mind

Not every failure is safe to replay. Committed output or tool calls normally prevent a retry unless a specific safe continuation applies; context overflow follows compaction recovery instead.
