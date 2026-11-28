# Plan a scoped security review

The `security_scan` tool plans security reviews and stores their findings, coverage, and reports. Native reviews use read-only repository inspection; separate cloud actions explicitly contact Codex Security rather than acting as a fallback.

## Why this is useful

Before reviewing a small local project, establish exactly which files are included. A saved plan records the scope and source snapshot so a later review does not silently run against different code.

## Example

For a local training repository you own, type this request in oms:

```text
Use security_scan preflight to plan a review of this repository.
Exclude vendor and dist. Show the planned scope only.
Do not start a scan or contact Codex Security cloud services.
```

oms can return a plan ID and fingerprint without launching the review.

## Keep in mind

Security tools are off by default. Native preflight requires Git and supported authentication: OAuth or the documented Bedrock provider-owned authentication, not ordinary API keys. Cloud actions require ChatGPT OAuth; starting a cloud scan consumes its separate allowance.
