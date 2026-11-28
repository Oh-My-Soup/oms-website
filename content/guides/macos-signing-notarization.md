# macOS signing and notarization

This page is for maintainers who publish oms releases. macOS binaries are built and signed on Linux in CI. With all five Apple secrets configured, CI uses a Developer ID certificate and submits the binaries for notarization. With none, signing is ad hoc; a partial set is an error.

## Why this is useful

A valid signature and notarization help macOS assess a downloaded release. When a binary fails to open, checking its signature separately from the online notarization ticket helps maintainers distinguish a damaged artifact from a ticket-lookup problem.

## Example

For a read-only signature check, run this on a Mac against your downloaded local `oms-darwin-arm64` binary:

```sh
codesign --verify --strict ./oms-darwin-arm64
```

This checks the binary's signature, as the release smoke job does. It does not prove that Apple's online notarization ticket is available or that the binary works under the hardened runtime.

## Keep in mind

- The App Store Connect `.p8` key downloads only once, so store it safely, and never commit or paste these files anywhere.
- A bare binary cannot carry a stapled notarization ticket. Quarantined downloads need Apple's online lookup; an unavailable ticket alone does not prove signing failed.
