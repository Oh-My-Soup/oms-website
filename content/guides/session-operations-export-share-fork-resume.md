# Save, revisit, or share a conversation

Session commands let you continue earlier work, make a separate copy of a conversation, export it to HTML, or publish an encrypted snapshot. These are different operations: resuming opens an existing session, while forking creates a new session you can develop independently.

## Why this is useful

You can stop for the day without rebuilding context tomorrow, or try another approach without replacing your original conversation. An export gives someone a readable record without access to your running agent.

## Example

Run either command from your project directory in a shell:

```bash
oms --continue
oms --resume
```

The first continues the previous session, or starts a new one if none exists. The second opens a picker so you can choose which saved conversation to revisit. Inside oms, `/fork` creates a separate copy of the current session.

## Keep in mind

`/export` produces unencrypted HTML that is not secret-redacted. `/dump` can also expose raw context and secrets. Review artifacts before sharing them, and treat an encrypted `/share` viewer link as private access to its contents.
