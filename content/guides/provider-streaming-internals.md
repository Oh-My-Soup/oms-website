# Follow a streamed reply

oms translates provider-specific stream messages into a common sequence of text, thinking, tool-call, and completion events. The agent and session layers consume that sequence to update the conversation while a reply is arriving.

## Why this is useful

This is useful when developing an integration or investigating a reply that appears unfinished. Receiving some text is not the same as receiving a successful terminal event, and partially streamed tool arguments are not the final arguments.

## Example

Use this simplified event trace when inspecting a text-only reply:

```text
start
text_start -> text_delta -> text_end
done, with reason "stop"
```

A provider adapter should translate its own protocol into this common lifecycle. A failed reply ends through the error path instead of being reported as successful merely because text arrived.

## Keep in mind

Tool arguments are parsed incrementally, then parsed again at the tool-call boundary. Stream events are delivered in push order without batching; the final message is available through the stream's `result()` method.
