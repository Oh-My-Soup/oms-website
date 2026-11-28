# Work through data in small steps

The `eval` tool runs Python or JavaScript in a persistent runtime. Each call is one code cell, and later cells in the same language can reuse its variables, imports, and loaded data.

## Why this is useful

When exploring a configuration file, you can load it once and ask several questions without rebuilding the setup each time. Printed values appear in the conversation, including supported rich output such as images.

## Example

In a project whose `package.json` has a dependencies field, ask oms to run this in a Python Eval cell:

```python
import json
data = json.loads(read('package.json'))
print(sorted(data['dependencies']))
```

You get the dependency names, and `data` remains available for the next Python cell.

## Keep in mind

Python requires a usable configured interpreter. Python and JavaScript keep separate state, and resuming oms in a fresh process does not restore the old runtime's variables.
