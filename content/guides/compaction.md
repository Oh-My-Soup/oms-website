# Make room in a long conversation

Compaction replaces older conversation history in the model's input with a summary, while keeping recent messages. The summary is saved in the session. Branch summaries serve a related purpose: they carry useful context from a branch you leave behind.

## Why this is useful

A long debugging session can fill the model's context window with old logs and dead ends. Compaction makes room to continue while carrying forward decisions and unfinished work instead of starting over from an empty conversation.

## Example

Type this command inside oms:

```text
/compact Keep the parser failure, the rejected fixes, and the next test to run.
```

The extra text tells the summarization process what matters for your next steps. Subsequent model input uses the resulting summary alongside the retained messages.

## Keep in mind

A summary is not a word-for-word copy of the conversation. Keep exact details you will need in files or durable notes. Compaction makes room for input; it cannot raise a model's output-token limit.
