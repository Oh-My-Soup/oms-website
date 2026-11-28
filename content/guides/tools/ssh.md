# Work with an SSH host

The `ssh` tool opens named connections that oms can reuse for remote commands and file access. It supports your SSH agent, configured keys, or supplied credentials, with a session name identifying the destination.

## Why this is useful

When investigating your own build machine, a named connection keeps remote work separate from local commands. You can inspect a configuration file without copying it into the project first.

## Example

With `build` already configured as your own POSIX host, type this request in oms:

```text
List the configured SSH hosts.
Read ssh://build/etc/hosts and explain its entries.
Do not modify anything or run commands on other hosts.
```

oms can use the configured connection to return that remote text file.

## Keep in mind

Local OpenSSH is required; remote file access needs a verified POSIX shell and supports UTF-8 files up to 1 MiB. Never put passwords in SSH URLs or project configuration as literals; use your existing agent/key setup or an environment reference.
