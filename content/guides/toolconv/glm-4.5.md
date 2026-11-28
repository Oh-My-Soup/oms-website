# Recognize GLM tool calls

GLM-4.5 and GLM-4.6 use an XML-like tool-call format. The function name follows the opening tag, and each argument has separate name and value tags. oms provides a `glm` text converter for this convention.

## Why this is useful

When a GLM integration prints tool syntax instead of running a tool, inspect the argument layout before treating the response as broken JSON. GLM does not place one JSON object inside the call wrapper.

## Example

Compare a captured response with this illustrative weather request:

```text
<tool_call>get_weather
<arg_key>location</arg_key>
<arg_value>Beijing</arg_value>
</tool_call>
```

The function is `get_weather`, and the `location` argument is the unquoted string `Beijing`. In the reference format, non-string argument values use JSON instead.

## Keep in mind

The native server template and oms's text converter are separate implementations. Use the source's converter section when diagnosing oms-specific history handling or parsing recovery, rather than assuming upstream behavior is identical.
