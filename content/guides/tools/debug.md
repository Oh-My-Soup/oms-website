# Inspect a paused program

The `debug` tool connects oms to a debugger so it can pause your program, step through code, and inspect stack frames and variables. It uses debug adapters, the same kind of bridge many editors use.

## Why this is useful

When a calculation returns the wrong result, reading the source may not reveal which values actually reached it. Pausing at the relevant line lets you examine the program's real state without adding temporary print statements.

## Example

For your own local program already paused in an oms debug session, type:

```text
Show the current stack trace and the variables in the stopped frame.
Explain which values are relevant to the incorrect total.
Do not resume execution or evaluate expressions that change state.
```

You get the call path and current values for the stopped code.

## Keep in mind

Launching or attaching requires an available, compatible debug adapter. Debugger actions can run code or change process state; variable inspection is different from evaluating arbitrary expressions.
