# Recognize Python-like tool calls

The `gemini` text dialect lets oms read Python-like function calls inside `tool_code` fences. It is used for prompt-driven Gemma 3 tool calling and can also appear in malformed hosted Gemini output. It is not Gemini's native structured API.

## Why this is useful

If a response contains `default_api` or `print(...)`, you can identify it as a tool request rather than code to run in a Python interpreter. This distinction matters when diagnosing a model or parser mismatch.

## Example

This is an illustrative model-response fragment, not executable Python:

````text
```tool_code
print(default_api.get_current_temperature(location='London', unit='celsius'))
```
````

oms extracts the function name and keyword arguments; it does not evaluate the expression as Python. Results return in `tool_outputs` fences.

## Keep in mind

Hosted Gemini normally uses structured `functionCall` and `functionResponse` parts. Gemma 4 has a different token-delimited format, so these three protocols are not interchangeable.
