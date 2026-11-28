# Start oms from the command line

Run `oms` in a project directory to start a coding session. Add a prompt to begin with a task, or use `-p` to get one answer and exit.

## Why this is useful

You can ask a quick question from your shell without opening an interactive session. This also makes oms useful in scripts that need a text answer.

## Example

From your project directory, run:

```sh
oms -p "Summarize this project's entry points"
```

oms reads the relevant project files, prints its answer, and exits. Run `oms` without `-p` when you want to keep asking questions or work through changes together.

For a command's available flags, use `oms <command> --help`.

## Keep in mind

Some plain words, such as `marketplace` or `extensions`, are treated as plugin commands and only print a hint. Use `oms launch <word>` when you really meant that word as your prompt.
