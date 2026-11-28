# Build native code for local development

oms uses compiled Rust addons alongside its JavaScript code. Local host builds normally use Cargo; release addons use Bazel. The build driver installs the resulting addon where the loader expects it, so source changes can be exercised by the application.

## Why this is useful

Pulling a Rust change does not update an addon already on disk. If a source checkout reports a missing native export, rebuilding the host addon brings its implementation back in step with the JavaScript bindings.

## Example

From the repository root, with the development toolchain available, run:

```bash
bun run build:native
```

The default Cargo-backed host build installs the addon into `packages/natives/native/` and regenerates declarations and JavaScript exports. Restart the process that loaded the old addon before trying the changed behavior.

## Keep in mind

- Bazel artifact builds do not regenerate the committed binding declarations. Use `build:bindings` when changing the public Rust API.
- Cross-platform release artifacts are not substitutes for a host addon. Windows development hosts use the Cargo path rather than explicit Bazel cross targets.
