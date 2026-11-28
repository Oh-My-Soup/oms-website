# Share a live session

Collab lets another person follow your running oms conversation, including its history, tool activity, and helper agents. Guests join from oms or a configured browser client. Your machine continues running the agent and its tools; this is session sharing, not terminal mirroring.

## Why this is useful

A teammate can review a debugging session without asking you to paste every log. Choose read-only sharing for observation, or deliberately give control access when you want them to prompt and interrupt the agent too.

## Example

Inside the session you want to share, enter:

```text
/collab view
```

Send the resulting read-only invitation to your teammate. They can follow the conversation but cannot steer it. Run `/collab stop` when you want to end sharing.

## Keep in mind

Both invitation types are secrets: even read-only guests can see the back-transcript. A full `/collab` link also grants prompting, interruption, and helper-agent control, so share it only with people you trust to influence work on your machine.
