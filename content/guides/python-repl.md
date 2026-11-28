# Keep Python work between steps

The Python backend of `eval` runs one cell at a time in a retained Python process. Variables and imports normally survive between calls, so the agent can explore data without loading everything again for each calculation.

## Why this is useful

When an analysis needs several steps, you can load data once and ask follow-up questions about it. The runner itself does not need Jupyter, although Python and any libraries your analysis uses must be available.

## Example

Type this plain-language request into oms; you do not need to write tool JSON:

```text
Use Python eval to set samples = [12, 18, 24].
In a second cell, print their average using the retained samples variable.
```

With the default session kernel mode, the second call can reuse the list from the first. In `per-call` mode, each call starts fresh instead.

## Keep in mind

Code completed before an error can leave state behind. If the process dies mid-cell, oms does not automatically replay that cell because it cannot know which work already completed.
