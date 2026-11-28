# How JavaScript reaches native code

The native package has two main layers: a JavaScript loader that selects an addon, and Rust bindings that provide its functions. Higher-level oms code uses those functions for tasks such as search, editing, terminal output, and process handling.

## Why this is useful

Contributors need to fix problems at the right layer. A wrong addon path belongs to the loader, an incorrect search result may belong to Rust, and the way a result appears in chat belongs to its consumer.

## Example

Use this source-reading trace when investigating a local search problem. It describes the architecture, not a command to run:

```text
Consumer imports @oh-my-soup/pi-natives
Loader selects and loads the platform addon
Generated JavaScript exports expose Rust bindings
Consumer calls a binding and renders its result
```

Following the trace separates loading failures from function behavior and presentation problems.

## Keep in mind

The root import loads native code immediately. The `desktop`, `clipboard`, `path`, and `vcs` subpaths defer loading until a native operation needs it; importing one does not necessarily test whether its addon will load successfully.
