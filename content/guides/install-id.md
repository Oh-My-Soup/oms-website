# The install ID

oms creates one random ID per installation and stores it in a small file. Some providers and services need a stable installation identity, for example OpenAI Codex compatibility or usage reporting to an auth broker, and this ID fills that role. It is a random UUID, not built from your hostname, username, hardware, or account.

## Why this is useful

If you want to know what identifier oms may send, or you want a fresh one, this page tells you where it lives and when it changes. Clearing sessions or settings does not touch it, so you know exactly what resets it.

## Example

Run this in your terminal to see the current ID:

```bash
cat ~/.oms/install-id
```

The file holds a single UUID line. Deleting it makes oms generate another ID when it next needs one in a new process. If you set `PI_CONFIG_DIR`, the file lives under that base folder instead, shared by all its profiles.

## Keep in mind

- The ID itself contains no personal data, but some services receive it together with other details such as your hostname.
- Editing the file while oms runs has no effect until the next start.
