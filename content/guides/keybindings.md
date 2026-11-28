# Keyboard shortcuts

oms has keyboard shortcuts for common actions: switching models, toggling plan mode, searching your prompt history, approving a tool call, and more. Type `/hotkeys` in a session to see the built-in list. You can remap any application action in your own file.

## Why this is useful

If a default chord clashes with your terminal or editor, or you simply reach for a different key out of habit, you can change it once and keep it across every session.

## Example

Create `~/.oms/agent/keybindings.yml`. Each key is an action ID and each value is a chord, or a list of chords:

```yaml
app.model.cycleForward: Ctrl+P
app.model.selectTemporary: Alt+P
app.plan.toggle: Alt+Shift+P
app.history.search: []
```

The first three lines set the model and plan-mode shortcuts. The last line uses an empty list to switch off prompt-history search entirely. Chord names are not case-sensitive and use the same notation shown in the interface, such as `Shift+Enter`.

## Keep in mind

Bindings go in `keybindings.yml`, not in `config.yml`. oms also offers a Vim editing mode for the prompt editor.
