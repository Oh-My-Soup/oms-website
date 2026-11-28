# Ask a question across memories

The `reflect` tool asks the active memory backend about saved information. Hindsight can synthesize an answer across memories; Mnemopi returns relevant recalled context for oms to interpret instead.

## Why this is useful

Several sessions may contain pieces of the same decision. Reflection helps bring those pieces together when you need the reasoning behind a project convention, rather than one isolated search hit.

## Example

Type this request in oms:

```text
Use reflect to answer: why did we choose the current date format?
Focus on compatibility decisions, not display preferences.
Separate remembered reasons from anything we still need to confirm.
```

The result supplies either Hindsight's synthesized response or Mnemopi's formatted memories. oms can use that material to explain what is known and what remains uncertain.

## Keep in mind

This tool requires Hindsight or Mnemopi, and memory is off by default. Hindsight sends the query to its configured server; Mnemopi may also use configured providers during recall.
