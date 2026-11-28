# Inspect your desktop apps

The computer helpers let oms see and operate native applications through screenshots, keyboard and mouse input, and your operating system's accessibility information. Unlike the browser helpers, they work with desktop windows rather than web-page elements.

## Why this is useful

A problem may appear only in a desktop editor or system dialog. Oms can inspect that window directly instead of relying on your description of what is on screen.

## Example

Enable the feature with `/computer`, then type this request in oms:

```text
Inspect my Code window using the computer helpers.
Take a screenshot and read its accessibility tree.
Do not click, type, change focus, or read the clipboard.
```

You get a description grounded in the selected window's visible state.

## Keep in mind

Computer access is off by default and depends on platform capabilities and permissions. Screenshots can expose private information; choose the window carefully and close sensitive content before sharing it.
