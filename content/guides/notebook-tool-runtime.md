# Edit notebook cells safely

oms reads `.ipynb` files as editable text with cell markers, so the agent can change a notebook without manually rewriting its JSON. Reading and editing a notebook does not run its code.

## Why this is useful

You can ask for a small notebook correction while preserving its existing structure and metadata. Separating editing from execution matters when cells are expensive, depend on a particular environment, or have side effects.

## Example

Type this request into oms, with `analysis.ipynb` in your project:

```text
Read analysis.ipynb and explain its cells.
Fix the typo in the first Markdown cell using the notebook edit path.
Do not execute any code cells.
```

The agent can use the cell-marked view and edit pipeline to round-trip the change back into notebook JSON.

## Keep in mind

Stored outputs are preserved even when code changes, so they may no longer match the source. The standalone `write` tool does not convert cell markers into notebook JSON; Python execution is a separate `eval` operation.
