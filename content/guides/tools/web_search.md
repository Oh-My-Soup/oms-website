# Find current information on the web

The `web_search` tool searches through the configured web model or search engine and returns sources, sometimes with an answer. It supports familiar query filters such as `site:` and quoted phrases.

## Why this is useful

Library behavior and documentation change over time. Searching the official documentation gives oms a source to consult instead of relying only on what its model remembers.

## Example

Type this request in oms rather than writing tool JSON:

```text
Search for: site:typescriptlang.org "satisfies"
Explain when the satisfies operator is useful.
Link the official documentation supporting your explanation.
```

oms can use the returned sources to ground its answer and give you links to read further.

## Keep in mind

Search filters vary by provider and may be relaxed if they eliminate every result; check any notice and the actual source URLs. Searches leave your machine, and the configured provider chain is not a guarantee of zero billing, so keep secrets out of queries.
