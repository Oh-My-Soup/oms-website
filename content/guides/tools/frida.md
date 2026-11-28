# Inspect a running local fixture

The `frida` tool connects oms to running programs for runtime inspection and instrumentation. It can list loaded modules and symbols without needing the program's source code or a language-specific debugger.

## Why this is useful

A small test program may load a different library than you expected. Inspecting its loaded modules can reveal which files the running process actually uses, rather than which ones happen to be present on disk.

## Example

For a local test program you own, already running as `hello-fixture`, type in oms:

```text
Use Frida to find and attach to my local hello-fixture process.
List its loaded modules, then detach. Do not install hooks,
read application data, write memory, or terminate the program.
```

You get a runtime module inventory, and detaching leaves the attached program running.

## Keep in mind

First use needs Python 3.9+ and provisions the pinned Frida package. Attachment still injects an inspection agent; use an authorized disposable fixture, not a production process or an application containing sensitive data.
