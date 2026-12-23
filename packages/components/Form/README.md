# Form

Dynamic form rendered from a JSON definition: 1-3 columns, sections, every Fluent input/picker, conditional visibility, validation. Emits the values as JSON.

![Form screenshot](../../../docs/screenshots/Form.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-field--default — see `parity/Form.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Definition | Multiple | input | yes | Form definition JSON: { columns, sections: [{ title, columns, visibleWhen, fields: [{ key, type, label, required, visibleWhen, span, options, ... }] }] }. |
| Values | Multiple | bound | no | Form values as a JSON object keyed by field key. Read as initial/external values; written on every change. |
| Columns | Enum | input | no | Number of grid columns (a section can override it). |
| MinColumnWidth | Whole.None | input | no | Minimum column width in px; columns collapse to fit narrow containers. |
| Size | Enum | input | no | Size of every input. |
| LabelOrientation | Enum | input | no | Label position relative to the input. |
| ValidateOn | Enum | input | no | When validation messages first appear. |
| ReadOnly | TwoOptions | input | no | Makes every input read-only. |
| ShowSubmit | TwoOptions | input | no | Shows the submit button. |
| SubmitLabel | SingleLine.Text | input | no | Submit button text. |
| ShowReset | TwoOptions | input | no | Shows the reset button. |
| ResetLabel | SingleLine.Text | input | no | Reset button text. |
| IsValid | TwoOptions | output | no | True when no visible field has a validation error. |
| Errors | Multiple | output | no | JSON object of validation messages keyed by field key (visible fields only). |
| ChangedField | SingleLine.Text | output | no | Key of the field that changed last. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnChange | common-event | Raised when any value changes. |
| OnSubmit | event | Raised when Submit is pressed and the form is valid. |
| OnReset | event | Raised when Reset is pressed. |


## Parity

Status: verified · Bundle tier: none

Composite control built on Field. Checked packages/core/formView.ts against the published react-field@9.5.7 .d.ts: LabelOrientation/Size/ReadOnly/Required/ValidationState/ValidationMessage map to Field's orientation/size/(per-control readOnly)/required/validationState/validationMessage, and each field definition's optional `hint` is wired to Field's hint slot (confirmed in formView.ts:renderField, though not documented in the Definition property's description). Date/time pickers use native date/time inputs through Fluent Input because DatePicker/TimePicker live in separate compat packages (ADR-0002).

## Unmapped Fluent props

- `DatePicker/TimePicker`: Separate compat packages; native date/time Input used instead.

---
Generated from `specs/Form.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
