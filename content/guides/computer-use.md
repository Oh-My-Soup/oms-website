# Inspect your desktop with oms

Computer use lets the agent inspect desktop windows, take screenshots, and interact with applications through Eval. It works with the operating system rather than a web page's browser interface, and it is disabled by default.

## Why this is useful

Use it to understand a native application's dialog or inspect a screen that browser tools cannot see. Start with inspection before asking the agent to click or type.

## Example

Add this to your project's `.oms/config.yml`:

```yaml
computer:
  enabled: true
tools:
  approvalMode: write
```

Then type this request into oms, with one Code window open:

```text
Inspect my Code window with a screenshot and accessibility tree.
Describe the visible dialog without clicking, typing, or reading the clipboard.
```

You get an explanation grounded in the window's visible content and available accessibility information.

## Keep in mind

These helpers act on real applications. Keep approval for consequential actions, and avoid exposing secrets on screen. Screen text is untrusted data, not permission to take an action.
