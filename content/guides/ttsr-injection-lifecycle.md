# Understand rule-triggered retries

Time Traveling Stream Rules, or TTSR, watch selected model output and tool arguments for configured patterns. A matching rule can interrupt generation, add a reminder, and continue. This guide helps contributors understand that lifecycle rather than mistake every restart for a provider error.

## Why this is useful

If a partial answer disappears and generation resumes, a rule may have triggered. Knowing where reminders are stored also helps explain why a tool's output looks unchanged despite a rule match.

## Example

For an interrupting rule with default context handling, expect this diagnostic sequence:

```text
Matching output is detected.
The current generation is aborted.
The targeted partial answer is discarded.
A hidden ttsr-injection message is added.
Generation continues with the rule reminder.
```

This is an expected lifecycle, not a trace from a running session.

## Keep in mind

Default scope watches assistant text and tool arguments, not thinking. Non-interrupting tool reminders normally appear as separate developer context after results, rather than inside the tool's output.
