# Find the right Rust crate

The Rust workspace splits native functionality into crates for editing, searching, shell commands, media, and other tasks. These are contributor-facing implementation details. JavaScript consumers normally use `@oh-my-soup/pi-natives`, rather than calling the crates directly.

## Why this is useful

When an embedded shell command behaves incorrectly, the JavaScript tool wrapper may not own the bug. The crate map helps you follow the request to the shell interpreter, the command implementation, or the shared filesystem code before making a change.

## Example

For a local shell-utility investigation, follow this source map. It is an ownership guide, not a runnable command:

```text
@oh-my-soup/pi-natives -> pi-natives -> pi-shell
pi-shell -> brush-core: parsing and interpretation
pi-shell -> pi-builtins: builtins and command-line utilities
pi-shell -> pi-vfs / pi-walker: filesystem access and traversal
```

This separates a parsing problem from a utility or directory-walking problem, giving you a smaller place to investigate.

## Keep in mind

A crate's presence in the workspace does not make it a public JavaScript API. The package's exported bindings define what callers can use.
