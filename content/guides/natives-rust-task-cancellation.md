# Understand native cancellation

Native work runs outside JavaScript through Rust task helpers. Some operations accept a timeout or an abort signal, allowing oms to stop a search or command without waiting for all its work to finish.

## Why this is useful

This is useful when contributing a long-running native operation or investigating why cancellation feels delayed. Blocking loops must check for cancellation themselves; accepting an abort signal is not enough to interrupt work that never checks it.

## Example

For a native search that appears slow to stop, trace these steps in the implementation:

```text
JavaScript AbortSignal -> CancelToken
Worker loop -> heartbeat()
Cancellation detected -> rejected promise
```

This tells you where to look for a missing cancellation check: inside the worker's repeated work, not just at its entry point.

## Keep in mind

Shell cancellation normally returns structured `cancelled` or `timedOut` flags instead of a rejected promise. Several conversion helpers expose no cancellation option, so do not assume every native task can be interrupted.
