# Questionnaire

Inspection questionnaire driven by JSON: questions appear or hide based on earlier answers (showIf/visibleWhen), with optional paging, progress and per-section validation. A subway-style step navigator on the left shows each section's validation/progress state with Fluent icons.

![Questionnaire screenshot](../../../docs/screenshots/Questionnaire.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-field--default — see `parity/Questionnaire.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Definition | Multiple | input | yes | Questionnaire JSON: { title, sections: [{ title, questions|fields: [{ key, type, label, options, required, visibleWhen, requiredWhen }] }] }. |
| Answers | Multiple | bound | no | Answers as a JSON object keyed by question key. |
| Attachments | Multiple | input | no | Host-provided attachment thumbnails as a JSON object keyed by question key, merged with any files attached in this session. |
| Layout | Enum | input | no | All sections on one page, or one section per page with Back/Next. |
| Columns | Enum | input | no | Number of grid columns. |
| Size | Enum | input | no | Size of every input. |
| ShowProgress | TwoOptions | input | no | Shows the answered-questions progress bar. |
| ProgressBarShape | Enum | input | no | Corner shape of the progress bar. |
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
| Steps | Multiple | output | no | JSON object of step status keyed by section key: notStarted | inProgress | complete | error. |
| UploadKey | SingleLine.Text | output | no | Question key of the most recently attached file. |
| UploadFileName | SingleLine.Text | output | no | File name of the most recently attached file. |
| UploadFileType | SingleLine.Text | output | no | MIME type of the most recently attached file. |
| UploadFileData | Multiple | output | no | The most recently attached file, as a data: URL. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnChange | common-event | Raised when any answer changes. |
| OnSubmit | event | Raised when Submit is pressed and every visible question is valid. |
| OnPageChange | event | Raised when the page changes (paged layout). |
| OnFileUpload | event | Raised when a file is attached to a question; read it from UploadKey/UploadFileName/UploadFileType/UploadFileData. |


## Parity

Status: verified · Bundle tier: icons-and-file-types

Shares the Form engine and field renderer (packages/core/forms.ts, formView.ts), already verified against react-field@9.5.7 for the Form spec; same mapping applies here (LabelOrientation/Size/Required/ValidationState/ValidationMessage -> Field props). Checked Questionnaire.tsx's own Fluent usage against the published .d.ts: ProgressBar's value (0-1 decimal) and thickness="medium" are valid ProgressBarProps; the step navigator (packages/core/stepNav.ts) renders a FluentIcon per step status, matching sizeTier "icons". Each section is a page in paged layout. Added ProgressBarShape (react-progress .d.ts: shape rounded/square), previously left at thickness="medium" with no shape set. Also derive ProgressBar.color (brand/success/error) from the already-computed per-section status instead of leaving it at the Fluent brand default: error when any shown section has a validation error, success once every visible question is answered with none, otherwise the default. This is computed, not exposed as a settable property, since it mirrors a signal the control already tracks for its own step navigator. Per ADR-0008, a non-image attachment now shows a branded file-type icon (from @fluentui/react-file-type-icons, a CDN-hosted image) derived from the attached file's extension, instead of a plain "File attached" text chip.

## Unmapped Fluent props

_none recorded yet_

---
Generated from `specs/Questionnaire.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
