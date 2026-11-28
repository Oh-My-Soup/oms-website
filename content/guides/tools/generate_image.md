# Make an image from a description

The `generate_image` tool creates images from a prompt or edits images you provide. It saves generated files to temporary paths and reports which provider and model produced them.

## Why this is useful

When exploring an illustration for a page, describing the subject, style, and composition gives you something concrete to review before adding an asset to your project.

## Example

Enable `generate_image.enabled` and configure an available image model with credentials. Then type this request in oms:

```text
Generate a square illustration of a ceramic soup bowl on a table.
Use a simple flat-color style, warm lighting, and no text.
Open the generated file so I can review it.
```

Oms requests the image and, if the provider returns one, opens the saved result for inspection.

## Keep in mind

The feature is off by default. Prompts and reference images are sent to the selected provider; supported sizes and edit limits vary, and generated files are temporary until you save them elsewhere.
