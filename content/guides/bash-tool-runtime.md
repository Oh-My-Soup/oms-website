# How the bash tool runs commands

For ordinary local, non-interactive commands, oms uses an embedded shell that keeps variables, functions, and the working directory between calls. Long output is shortened for the model and can be saved as an artifact for later reading.

## Why this is useful

Builds and tests can print thousands of lines. oms keeps the beginning and end visible rather than flooding the conversation. Its non-interactive defaults also disable pagers and editor prompts, reducing unexpected pauses.

## Example

Type a request like this into oms:

```text
Run the full test suite and show me only the failures.
```

If output exceeds the inline budget (50 KiB by default) and capture succeeds, the result includes an `artifact://` link. The model can read that saved log to find failures. Artifacts also have a size cap, so very large logs may still omit their middle.

## Keep in mind

- Approving a command with `bash.patterns` is not a sandbox: an approved command has normal access to files and the network.
- `bash.patterns` rules do not cover shells started from `eval`; pair them with a `tools.approval.eval` policy.
