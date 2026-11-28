# Understand a compiled program

The `disasm` tool opens binaries in IDA, Ghidra, or Binary Ninja for static analysis. It lets oms inspect functions, references, and decompiled code without using the live-process debugger.

## Why this is useful

You may need to understand a small program you built when its source is unavailable in the current workspace. Static analysis can show its structure without launching that program.

## Example

With Ghidra and a Java 21+ JDK configured, type this request in oms:

```text
Open my local hello-world binary with disasm's Ghidra backend.
Discover the query schema, then list its functions using read-only
queries. Do not execute the binary or modify its analysis.
```

You get a function inventory to guide a closer inspection.

## Keep in mind

Listing backends does not prove their applications are installed or licensed. Queries and address formats differ by backend, and even read-only queries require execution approval because they run through an analysis worker.
