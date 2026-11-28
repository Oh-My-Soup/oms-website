# Follow terminal input and layout

The interactive runtime connects terminal input, focused controls, transcript layout, and screen updates. The TUI package owns terminal mechanics; the coding agent owns session meaning, including when messages and tools finish.

## Why this is useful

A missed keystroke and a collapsed tool display have different causes. Following the ownership boundaries helps contributors investigate the right layer without changing agent execution to fix a display problem.

## Example

For a key that never reaches the editor, follow this documented input path:

```text
stdin
ProcessTerminal
StdinBuffer
TUI.#handleInput
focusedComponent.handleInput
```

`StdinBuffer` assembles fragmented terminal sequences and bracketed paste before dispatch. Input listeners can consume or transform input before the focused component receives it.

## Keep in mind

A tool display can shrink to one row or become hidden when space is tight without cancelling the tool. Likewise, a settled transcript block remains live until the renderer acknowledges its move into history.
