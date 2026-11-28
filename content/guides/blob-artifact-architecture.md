# Where oms stores images and long output

oms keeps session files small by storing bulky data elsewhere. Images are saved in a shared blob folder and referenced by their content hash. Tool logs and subagent reports are saved next to the session, reachable through `artifact://` and `agent://` links.

## Why this is useful

A session with many screenshots or long build logs would otherwise become a large file to load and resume. With this split, identical image content can be shared across sessions, and saved command output can be read without rerunning a command.

## Example

After a command returns an artifact link, use that link in your request. For example, if it returns `artifact://3`, type this into oms:

```text
Read artifact://3 and summarize the errors.
```

Or read a subagent's report by its name:

```text
Read agent://ApiScout and list the files it found.
```

oms opens the saved file for the current session, so nothing needs to be rerun.

## Keep in mind

- Artifact numbers belong to one session; `artifact://3` in another session is a different file.
- Artifacts have a size cap and capture can fail; check the result's warnings. Whole reads above 8 MiB are refused, so use line ranges.
