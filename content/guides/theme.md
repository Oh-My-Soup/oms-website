# Change how oms looks

Themes set the colors oms uses in the terminal: text, borders, message backgrounds, diffs, syntax highlighting, and the status line. oms ships with built-in themes, and you can write your own as a JSON file. It keeps one theme for dark terminals and one for light terminals.

## Why this is useful

The default colors may be hard to read on your terminal background, or may clash with the rest of your setup. A custom theme lets you match your editor palette or raise contrast where you need it.

## Example

Pick a built-in theme for dark terminals from your shell:

```bash
oms config set theme.dark titanium
```

For your own theme, save a file such as `~/.oms/agent/themes/my-theme.json` with a `name` and every required color, then choose it in `/settings` under Appearance, Dark Theme or Light Theme. The choice is stored as `theme.dark` or `theme.light` in your global config.

## Keep in mind

A custom theme must define all required color tokens. Start from the minimal skeleton in the full reference rather than from a blank file.
