# Export

Exports the Records/Columns dataset to a downloaded .xlsx, .docx, .pdf, or .pptx file. Shares the exact same Records/Columns dataset shape as DataGrid, so any collection already bound to a DataGrid, or flattened from any other dataset-driven control, can be exported as-is by pointing a second control at it.

![Export screenshot](../../../docs/screenshots/Export.png)

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/Export.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: Export (generate and download using the Format property) or Export:<format> (one-off override: xlsx, docx, pdf, or pptx). |
| Format | Enum | input | no | File format used when the button is clicked, or when InputEvent is 'Export' with no override. |
| FileName | SingleLine.Text | input | no | Downloaded file name, without extension (the right extension is added automatically). |
| Title | SingleLine.Text | input | no | Worksheet name (xlsx) or document/slide heading (docx/pdf/pptx). Defaults to FileName when empty. |
| RowsPerSlide | Whole.None | input | no | pptx only: how many data rows per slide before starting a new slide (the header row repeats on each). |
| ShowButton | TwoOptions | input | no | Shows a clickable button that exports on click. Turn off to trigger export only via InputEvent, e.g. from another control's action. |
| Label | SingleLine.Text | input | no | Button text. Defaults to 'Export to <format>' derived from Format. |
| Appearance | Enum | input | no | Button appearance. |
| Disabled | TwoOptions | input | no | Disables the button and ignores InputEvent commands. |
| EventName | SingleLine.Text | output | no | Exported or Error, for the most recently attempted export. |
| ErrorMessage | SingleLine.Text | output | no | Set when EventName is Error; empty otherwise. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnExport | event | Raised after a file was generated and the browser download was started. |
| OnError | event | Raised when generation failed; see ErrorMessage. |

## Datasets

### Records



### Columns

- `ColDisplayName` (SingleLine.Text)
- `ColWidth` (Whole.None)

## InputEvent commands

- `Export:[format]`: Generates and downloads the file, using the Format property, or a one-off override (xlsx, docx, pdf, pptx) when an argument is given.

## Parity

Status: unverified · Bundle tier: export

Not a Fluent UI control wrapper (no Storybook story): a utility control that generates a file client-side from tabular data and triggers a browser download. Tabular only, by design: a worksheet (xlsx), a single table in a one-page document (docx/pdf), or a table split across slides in groups of RowsPerSlide (pptx). No charts, images, or free-form layout in the exported file. Large datasets: xlsx and docx hold the whole table in memory and have no practical row limit for typical PCF use; pdf paginates automatically (jspdf-autotable); pptx splits every RowsPerSlide rows onto a new slide, repeating the header row. Per ADR-0008, the export button shows a branded file-type icon (from @fluentui/react-file-type-icons, a CDN-hosted image, not the usual @fluentui/react-icons registry) matching the selected Format.

## Unmapped Fluent props

- `charts, images, rich formatting`: Tabular export only, by design: one table per file, no free-form document layout.
- `multi-sheet/multi-table export`: One Records/Columns pair per control instance; use several Export controls (and Power Fx conditions on InputEvent) for multiple tables.

---
Generated from `specs/Export.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
