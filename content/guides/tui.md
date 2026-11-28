# Build terminal UI for extensions

The terminal UI integration lets extension authors show custom components inside oms. Components render rows of text and can handle input; the host manages focus, overlays, and returning to the editor.

## Why this is useful

Use a custom component when a workflow needs more than a notification, such as an interactive picker. Rendering within the terminal's available width keeps the interface usable when someone resizes their window.

## Example

In an extension component module, this helper prepares a width-safe row:

```ts
import { replaceTabs, truncateToWidth } from '@oh-my-soup/pi-tui';

const renderRow = (text: string, width: number): string => {
  return truncateToWidth(replaceTabs(text), width);
};
```

Use the helper for rows returned by the component's `render(width)` method. It expands tabs and truncates text with awareness of terminal formatting.

## Keep in mind

Custom UI must call `done(result)` to finish. It is not mounted in RPC mode, even when `hasUI` is true for protocol-backed dialogs; headless callers need a non-interactive path.
