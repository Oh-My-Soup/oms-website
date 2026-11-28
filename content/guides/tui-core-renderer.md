# Understand terminal frame updates

The terminal renderer separates retained history from the live screen area, called the viewport. The application decides which rows are ready for history; the renderer writes those rows once and repaints changes in the viewport.

## Why this is useful

Contributors investigating duplicated transcript rows or disappearing overlays need to know which layer owns the content. A row scrolling offscreen does not, by itself, make that row final.

## Example

Use this conceptual sequence when inspecting a history-write bug:

```text
The application offers history batch 7 and a viewport.
The renderer writes batch 7 and acknowledges it.
The next frame updates only the viewport.
Batch 7 is not written again.
```

The batch identifier prevents a repeated render from duplicating the same history. Overlays belong to the viewport and never become history.

## Keep in mind

Resizing may deliberately replay history according to the selected policy. Native Tern surfaces use a separate rendering path, so this row-based contract does not describe them.
