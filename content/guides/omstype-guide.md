# Validate data with omstype

omstype is the repository's schema library: it describes the shape of data and checks values at runtime. Contributors use it for inputs that need more than TypeScript's compile-time checks, including tool arguments.

## Why this is useful

A value from a model or configuration file can be wrong even when your code has types. A schema lets you reject invalid input and apply defaults before the rest of the program uses it.

## Example

In TypeScript code inside a source checkout:

```typescript
import { type } from '@oh-my-soup/omstype';

const options = type({ count: 'number = 10' });
const result = options({});
if (result instanceof type.errors) {
  throw new Error(result.summary);
}
```

On successful validation, `result` contains the default count of `10`.

## Keep in mind

Use the schema call for tool validation, not `.allows()`, which skips defaults and transformations. Custom predicates and transformations validate locally but are not fully represented in the JSON Schema sent to providers.
