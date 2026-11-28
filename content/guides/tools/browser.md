# Inspect a working web page

The browser helpers let oms open pages, inspect what is visible, interact with controls, and capture screenshots through Eval. Use them when a page needs JavaScript or interaction; ordinary static pages usually only need `read`.

## Why this is useful

Source code cannot show whether a menu actually opens or a mobile layout clips its text. A browser gives the agent the rendered page and the state produced by a real interaction.

## Example

With your development server already running, type this request in oms:

```text
Open http://localhost:4173 in the browser at a 390-pixel width.
Inspect the navigation, open its menu, and take a screenshot.
Report any clipped labels without changing files.
```

You get a review of the rendered interface rather than a guess from the markup.

## Keep in mind

Browser operations require execution approval, including inspection. Connected browsers may contain signed-in state; limit the request to the pages and actions you intend to share.
