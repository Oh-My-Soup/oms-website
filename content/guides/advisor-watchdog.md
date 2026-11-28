# Add a second pair of eyes

An advisor is an optional reviewer model that watches the primary agent's work and sends it concise advice. It has its own conversation and investigative tools. `WATCHDOG.md` supplies review instructions, while `WATCHDOG.yml` can define a roster of advisors.

## Why this is useful

During a difficult change, another model can notice a missed constraint or question an assumption while the main agent keeps working. This is ongoing review, not a replacement for your approval of consequential actions.

## Example

In an interactive oms session with an available advisor model, enter:

```text
/advisor on
/advisor status
```

The first command enables the configured advisors for this session without changing your saved setting. The second shows their state, models, context use, and cost. If no model resolves, status reports that rather than silently providing a review.

## Keep in mind

Default advisor tools are investigative, but a custom roster can grant mutating tools. Review those grants carefully; advisors follow normal approval policies and do not themselves approve the primary agent's actions.
