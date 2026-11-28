# Livestream your terminal

`oms stream` broadcasts your oms sessions to a public page at `live.omp.sh/<username>`, with the live terminal next to a chat column. Viewers see what your terminal shows, with secrets masked, but they cannot type into your session. A related command, `/record`, saves one session's screen to a local file instead.

## Why this is useful

If you want to show how you work with an agent, teach a workshop, or let teammates watch a long refactor, streaming shares the real terminal without screen-capture software.

## Example

Sign in once inside oms with `/login` and choose Stencil. Then, in your project directory:

```sh
oms stream --title "Refactoring the parser"
```

Start oms from another terminal in the same directory. Each new interactive session attaches automatically and shows `LIVE` with the viewer count in its footer.

## Keep in mind

Streaming needs an invite-only stencil.so account. Redaction masks known secrets and credential shapes, but cannot catch a secret it has never seen; add unusual ones to `stream.redactPatterns` or `secrets.yml`.

Chat messages are not redacted. Keep credentials and other private information out of chat.
