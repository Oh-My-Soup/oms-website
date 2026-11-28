# Recognize MiniMax text calls

oms's `minimax` dialect turns tool requests written inside a `minimax:tool_call` envelope into structured calls. It is a prompt-driven text format, separate from MiniMax's native structured tool API.

## Why this is useful

When debugging a text-based integration, you can tell a genuine call apart from a model's explanation by inspecting the envelope and named parameters. Results have no call IDs, so their order is also important.

## Example

This illustrative model-response fragment requests read-only inspection of a local source file:

```text
<minimax:tool_call>
<invoke name="read"><parameter name="path">src/main.ts</parameter></invoke>
</minimax:tool_call>
```

oms parses one `read` request. The application returns the actual file contents in a `function_results` block; the model must not write that result itself.

## Keep in mind

String parameter bodies are literal text, not XML-escaped text. A literal `</parameter>` ends the parameter, so this delimiter cannot be treated as ordinary content inside it.
