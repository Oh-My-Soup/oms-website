# Control oms with slash commands

Slash commands are instructions to the harness, entered in the oms composer rather than your system shell. Some open a picker, some inspect the session, and others start work or change settings.

## Why this is useful

You can inspect context, choose a model, manage background work, or revisit a session without asking the model to do it for you. Built-in commands have defined behavior; they are not ordinary chat requests.

## Example

Check how much context the current conversation uses:

```text
/context
```

If old logs are crowding out useful information, summarize with a focus:

```text
/compact Keep the agreed design and remaining tasks.
```

The first command inspects usage. The second changes the context sent to the model, so keep exact details you still need in notes or files.

## Find a command

Type `/` to browse available commands. The command reference below lists every built-in, its aliases, subcommands, examples, and restrictions, with a categorized jump index.

Installed skills, prompt templates, and extensions can add commands. `/skill:<name>` invokes an exposed skill; `/skills` manages registry packages. Their available names depend on your installation.

Sharing, deletion, scheduled work, and model-backed commands can have side effects or costs. Read the relevant entry before running them.
