# Understand native media helpers

Native media helpers handle jobs such as converting documents, drawing terminal images, reading clipboard images, and counting tokens. This topic is for contributors working where JavaScript calls into Rust, rather than people configuring an ordinary oms session.

## Why this is useful

A PDF can contain scanned pages without extractable text. Knowing what the converter returns helps you distinguish a document that needs OCR from a failed conversion, instead of silently treating both as empty content.

## Example

When diagnosing a PDF conversion, follow this result flow in the native integration:

```text
PDF bytes -> pdfToMarkdown(bytes)
Read markdown and pageCount
Inspect pagesNeedingOcr and hasEncodingIssues
```

You get extracted Markdown plus information about pages that need another extraction method. `pagesNeedingOcr` uses page numbers starting at one; the helper does not perform OCR itself.

## Keep in mind

Clipboard access can fail because of the host environment. Native conversion helpers do not all expose timeout or cancellation options.
