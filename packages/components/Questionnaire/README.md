# Questionnaire

Inspection questionnaire driven by JSON: questions appear or hide based on earlier answers (showIf/visibleWhen), with optional paging, progress and per-section validation. A subway-style step navigator on the left shows each section's validation/progress state with Fluent icons.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-field--default — see `parity/Questionnaire.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Definition | Multiple | input | yes | Questionnaire JSON: { title, sections: [{ title, questions|fields: [{ key, type, label, options, required, visibleWhen, requiredWhen }] }] }. |
| Answers | Multiple | bound | no | Answers as a JSON object keyed by question key. |
| Layout | Enum | input | no | All sections on one page, or one section per page with Back/Next. |
| Columns | Enum | input | no | Number of grid columns. |
| Size | Enum | input | no | Size of every input. |
| ShowProgress | TwoOptions | input | no | Shows the answered-questions progress bar. |
| ShowStepNav | TwoOptions | input | no | Shows the subway-style step navigator (one step per visible section) to the left of the questions. |
| ShowQuestionNumbers | TwoOptions | input | no | Prefixes visible questions with a running number. |
| ReadOnly | TwoOptions | input | no | Makes every answer read-only. |
| ShowSubmit | TwoOptions | input | no | Shows the submit button (last page when paged). |
| SubmitLabel | SingleLine.Text | input | no | Submit button text. |
| NextLabel | SingleLine.Text | input | no | Next button text (paged). |
| BackLabel | SingleLine.Text | input | no | Back button text (paged). |
| IsComplete | TwoOptions | output | no | True when every visible required question is answered and valid. |
| Progress | Whole.None | output | no | Percentage (0-100) of visible questions answered. |
| CurrentPage | Whole.None | output | no | Zero-based page index (paged layout). |
| Errors | Multiple | output | no | JSON object of validation messages keyed by question key. |
| Attachments | Multiple | input | no | JSON object of image URLs/data URLs keyed by question key; shown as a non-removable thumbnail. |
| UploadKey | SingleLine.Text | output | no | Key (item id) of the question that raised the last OnFileUpload. |
| UploadFileName | SingleLine.Text | output | no | Name of the last uploaded file. |
| UploadFileType | SingleLine.Text | output | no | MIME type of the last uploaded file. |
| UploadFileData | Multiple | output | no | Last uploaded file as a base64 data URL. |
| Steps | Multiple | output | no | JSON object of step status keyed by section key: notStarted | inProgress | complete | error. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnChange | common-event | Raised when any answer changes. |
| OnSubmit | event | Raised when Submit is pressed and every visible question is valid. |
| OnFileUpload | event | Raised when a file is chosen for a question; read the `Upload*` outputs to perform the upload. |
| OnPageChange | event | Raised when the page changes (paged layout). |


## Parity

Status: unverified · Bundle tier: icons

Shares the Form engine and field renderer (packages/core/forms.ts, formView.ts). Each section is a page in paged layout.

## Unmapped Fluent props

_none recorded yet_

---
Generated from `specs/Questionnaire.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
