# Inspect a compiled file

The `objdump` tool uses LLVM to inspect local executables, libraries, and object files without running them. It can show headers, sections, symbols, or machine instructions while leaving the inspected file unchanged.

## Why this is useful

When checking your own build output, section names and sizes help you understand what the compiler produced. You do not need to launch the program just to examine its layout.

## Example

Type this request in oms, pointing to an executable you built locally:

```text
Use objdump to list the sections in build/app.exe.
Explain the section names and sizes.
Do not execute or modify the file.
```

oms returns the section listing and can explain the metadata it contains.

## Keep in mind

LLVM tools must be available. If needed, run `oms setup objdump` in your terminal; inspection itself does not download tools. This tool accepts regular local files, not URLs or remote paths.
