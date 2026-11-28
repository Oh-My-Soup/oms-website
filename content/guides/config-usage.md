# Where oms looks for configuration

oms reads configuration from several places: your user folder (`~/.oms/agent`), the project's `.oms` folder, and folders used by other tools such as `.claude`, `.codex`, and `.gemini`. When the same setting or skill appears in more than one place, a fixed order decides which one wins.

## Why this is useful

If a setting does not take effect, the usual cause is that another layer overrides it. Knowing the order helps you decide whether a value belongs in the project, in your user config, or in a one-off overlay file.

## Example

For settings, the highest layers win: environment variables, then runtime overrides, then `--config` overlay files, then project settings, then your global `~/.oms/agent/config.yml`, then built-in defaults. Run this in your terminal to try a temporary overlay for one session:

```bash
oms --config ./review-settings.yml
```

The values in `review-settings.yml` apply only to this process and are never written back to your global config.

To keep separate configs for different work, start oms with a named profile:

```bash
oms --profile work
```

Its user config then lives under `~/.oms/profiles/work/agent/` instead of the default folder.

## Keep in mind

- Overlay files are strict: a missing file or invalid YAML stops startup.
- An invalid global `config.yml` is moved to a `.broken-...` backup and startup fails, so check the error for the backup path.
