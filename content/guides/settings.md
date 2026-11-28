# Configure oms with settings

Settings control oms's models, tools, appearance, and memory. Put shared preferences in `~/.oms/agent/config.yml` and project-specific ones in your repository's `.oms/config.yml`.

## Why this is useful

If you want to review shell commands before they run in an unfamiliar repository, project settings let you require approval there without changing every other project.

## Example

Create `.oms/config.yml` in the repository you want to work on:

```yaml
tools:
  approval:
    bash: prompt
```

Start `oms` in that repository. It will ask before running shell commands, so you can review each proposed command first. Other projects keep their existing settings.

Use `/settings` inside oms to explore available options. Values you do not set in the project file keep their global defaults.

## Keep in mind

Project values override global values. Lists replace the global list rather than appending to it.
