# Understand native command sessions

The native command layer provides persistent shells, one-shot commands, and pseudo-terminals, or PTYs, for interactive applications. It also supplies process and keyboard primitives used by oms. This topic is for contributors debugging those execution paths.

## Why this is useful

A command that works once but behaves differently on its second run may depend on retained shell state. Distinguishing a persistent `Shell` from `executeShell` helps you investigate the right lifecycle instead of blaming the command itself.

## Example

Use this implementation trace when investigating a persistent command session:

```text
First Shell.run -> create session -> execute command
Normal completion -> retain session
Next Shell.run -> reuse session
Timeout or error -> tear down session
```

The trace explains why ordinary runs can share state while a later run after a timeout may start fresh.

## Keep in mind

Native shells skip profile and rc files. A PTY is a separate path for interactive programs, and its setup failures can reject before a command starts.
