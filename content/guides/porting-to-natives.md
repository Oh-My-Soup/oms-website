# Move measured hot paths to Rust

Contributors can move expensive JavaScript work into `pi-natives`, the Rust-backed package used by oms. A useful port keeps the existing behavior while addressing a measured cost, rather than assuming native code is automatically better.

## Why this is useful

CPU-heavy work or platform integration can justify a native implementation. Measuring first helps you avoid a rewrite whose data conversion costs erase the benefit or whose errors differ from the original.

## Example

After changing a public Rust export, run this from the repository root:

```bash
bun --cwd=packages/natives run build:bindings
```

This builds host bindings and regenerates declarations and exports. Inspect `native/index.d.ts` for the intended JavaScript name, argument types, and synchronous or Promise return shape before migrating callers.

## Keep in mind

Compare the native implementation with the JavaScript baseline on representative inputs, including errors and boundary cases. Generated declarations alone do not prove the loaded addon contains the new export; the actual built artifact also needs a focused invocation.
