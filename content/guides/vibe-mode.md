# Vibe mode

Vibe mode turns your oms session into a director. Instead of editing files or running commands itself, the main agent hands work to background worker sessions, steers them, and checks their results. Each worker is a full coding agent with its own conversation. Workers come in two tiers: `fast` for mechanical work and `good` for judgment and review.

## Why this is useful

A larger change often splits into separate pieces, such as fixing a test, updating docs, and reviewing an API. Vibe mode lets several workers handle those pieces at once while the director keeps track of the whole job.

## Example

In an interactive oms session, enter vibe mode with a first instruction:

```text
/vibe fix the flaky test in packages/tui
```

The director spawns workers with self-contained briefs, keeps directing while they run, and reads the files they touched when results come back. Run `/vibe` again to leave the mode, which also stops any remaining workers.

## Keep in mind

A finished worker turn does not prove its claims are correct; the director must still verify the work. Vibe mode cannot run at the same time as plan or goal mode.
