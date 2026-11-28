# Keep native bindings in sync

Native bindings are the functions and types JavaScript can use from Rust. The public contract is recorded in `packages/natives/native/index.d.ts` and the exports in `index.js`. Rust functions that are absent from that surface are not public package APIs.

## Why this is useful

Changing a Rust function is only part of changing a binding. Callers also need the correct JavaScript name, argument types, and return behavior. In particular, changing a synchronous return into a promise breaks callers that do not await it.

## Example

After changing an exported Rust API, run this from the repository root in a development checkout:

```bash
bun --cwd=packages/natives run build:bindings
```

This builds the host addon, regenerates TypeScript declarations, and updates JavaScript exports and runtime enum objects. Review the generated signature and update its callers together, then exercise the changed function against the rebuilt addon.

## Keep in mind

- Import through public package entrypoints, not unexported `native/*` paths.
- A successful addon load does not validate every exported symbol. Generated declarations and the actual addon must agree.
