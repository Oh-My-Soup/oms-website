# Create a file with complete content

The `write` tool creates a file or replaces its full contents. It can also write supported archive entries and other writable resources, but ordinary file creation is its simplest use.

## Why this is useful

For a new configuration or fixture, supplying the complete content is clearer than constructing it through shell commands. For an existing file that needs only a small change, an anchored edit is usually the better fit.

## Example

Type this request in oms, choosing a new file path:

```text
Create fixtures/example-config.json with exactly this JSON:
{
  "enabled": true
}
```

oms writes the file and returns a receipt with its path and byte count. Depending on the project settings, language-server formatting or diagnostics may also run.

## Keep in mind

Writing an existing file replaces it, rather than appending. Read its current contents first and never use a shortened file preview as a complete replacement; session permissions and generated-file protections still apply.
