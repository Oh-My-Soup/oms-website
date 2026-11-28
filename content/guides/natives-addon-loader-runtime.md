# Diagnose native addon loading

The native loader finds the `.node` addon that matches your operating system, processor, and oms release. Standalone binaries can extract an embedded addon into a versioned cache. The loader then checks release identity before exposing its functions.

## Why this is useful

After an update, a native-loading failure may come from an old addon still loaded in a running process or a stale file on disk. Those need different responses: restarting addresses the first, while the loader's reinstall guidance addresses the second.

## Example

For a local diagnostic session, start oms from a POSIX terminal with startup markers enabled:

```bash
PI_DEBUG_STARTUP=1 oms
```

The markers on standard error show loading, extraction, and runtime setup stages. If loading fails, the final diagnostic lists candidate errors, helping you identify which file or stage failed rather than deleting caches blindly.

## Keep in mind

- Source checkouts skip the normal release-version check; a missing export can still indicate that you need to rebuild native code.
- x64 selection normally detects processor support. Do not force the modern variant onto hardware that cannot run it.
