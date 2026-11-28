# Environment variables

Many parts of oms read environment variables: provider API keys, proxy and endpoint settings, web search credentials, and switches for individual features. Besides your normal shell environment, oms also loads `.env` files, so you can keep these values in a file instead of exporting them every time.

## Why this is useful

Typing `export ANTHROPIC_API_KEY=...` in every new terminal gets old, and committing keys to a project is worse. A `.env` file in your oms agent directory gives every session the key automatically, while a variable already set in your shell still takes priority.

## Example

Create `~/.oms/agent/.env` with your key:

```dotenv
ANTHROPIC_API_KEY=sk-ant-your-key
```

oms checks the real process environment first, then fills in empty or missing values from the project `.env`, then `~/.oms/agent/.env`, then `~/.oms/.env`, and finally `~/.env`. An earlier non-empty value takes priority over later files.

## Keep in mind

A project `.env` is read from the directory where you launch oms, so do not commit one that contains real keys.
