# GPT-5 routing-header leaks

This research note describes a historical GPT-5 bug: text resembling internal tool-call headers sometimes appeared in generated content. It also separates those findings from the narrower protections currently used by oms.

## Why this is useful

If a response contains unexpected routing text and unrelated fragments, this note helps distinguish a model-output problem from a project bug. For models with mitigation enabled, oms scans finalized visible text and thinking, discards detected corruption, and retries up to twice.

## Example

For a local diagnostic session, run this in a POSIX terminal:

```bash
OMS_HARMONY_DEBUG=1 oms
```

This includes raw removed content in audit events instead of only a hash and redacted preview. Treat those events as potentially sensitive.

## Keep in mind

- These findings come from a historical snapshot, not a guarantee about current models. A routing marker alone does not prove corruption.
- Tool-argument detection needs a parse boundary that the main loop does not currently supply. Do not assume malformed tool arguments are automatically caught.
