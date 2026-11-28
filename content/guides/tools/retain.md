# Save a fact for later sessions

The `retain` tool stores durable facts in the active long-term memory backend. Give each fact enough context to make sense on its own when it is recalled in a later conversation.

## Why this is useful

Project conventions are easy to forget between visits. Retaining the convention and its reason can save you from explaining it again or correcting the same assumption repeatedly.

## Example

Type this request in oms instead of writing tool JSON:

```text
Retain this project decision:
Store dates in ISO 8601 format so the importer and exporter
use the same representation. This was agreed during our format review.
```

oms sends the fact to the configured memory backend for later recall.

## Keep in mind

Retain requires Hindsight or Mnemopi; memory is off by default. Hindsight acknowledges a queue, not a completed server write; Mnemopi confirms the local write before background extraction finishes. Do not include secrets, and remember that the configured memory scope controls which projects can recall the fact.
