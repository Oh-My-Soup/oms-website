# Look up GitHub work from oms

The `github` tool uses the GitHub CLI to search issues and pull requests, read repository files, and watch Actions runs. It also offers separate operations for creating, checking out, and pushing pull requests.

## Why this is useful

Before investigating a bug, you can check whether someone already reported it. A repository-scoped search brings that context into the conversation without requiring a browser session.

## Example

With `gh` installed and authenticated, enable the GitHub CLI tool under Settings, Tools. Then type in oms from your checkout:

```text
Search this repository's open issues for "installation".
Show at most five results with their links.
Do not create, edit, or post anything.
```

You get matching issue summaries to read before starting new work.

## Keep in mind

This tool is off by default and needs the GitHub CLI on PATH. Authentication determines access to private content; issue and pull-request reads can be retained in the local GitHub cache.
