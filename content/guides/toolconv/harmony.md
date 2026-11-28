# Read Harmony tool messages

Harmony separates a message's role, channel, recipient, and body with text markers. It is relevant when building a gpt-oss inference loop or inspecting oms's `harmony` converter, rather than when sending ordinary requests to a server that handles the format itself.

## Why this is useful

A tool request is an assistant message addressed to a function, not merely JSON appearing in the answer. Checking the recipient and ending marker helps explain why an integration did not hand control to a tool.

## Example

This illustrative response fragment uses the form emitted by oms:

```text
<|start|>assistant<|channel|>commentary to=functions.get_current_weather<|message|>{"location":"London"}<|call|>
```

The header selects the function, the body supplies its arguments, and `<|call|>` marks the handoff. It is a protocol example, not a command to paste into the terminal.

## Keep in mind

oms's decoded-text converter is distinct from native server handling. Keep internal reasoning separate from user-visible answers when inspecting channel output.
