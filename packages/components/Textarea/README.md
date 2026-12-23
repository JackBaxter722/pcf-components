# Textarea

Wraps Fluent UI v9 Textarea inside Field as a bound multi-line text field (e.g. inspection notes).

![Textarea screenshot](../../../docs/screenshots/Textarea.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-textarea--default, components-textarea--appearance, components-textarea--controlled, components-textarea--disabled — see `parity/Textarea.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Value | SingleLine.Text | bound | yes | The field's bound text value. |
| Label | SingleLine.Text | input | no | Field label. |
| Hint | SingleLine.Text | input | no | Field hint text shown under the control. |
| Required | TwoOptions | input | no | Field required indicator. |
| ValidationState | Enum | input | no | Field validation state. |
| ValidationMessage | SingleLine.Text | input | no | Field validation message. |
| Orientation | Enum | input | no | Label placement relative to the control. |
| Placeholder | SingleLine.Text | input | no | Placeholder text. |
| Appearance | Enum | input | no | Fluent Textarea appearance. |
| Resize | Enum | input | no | Which direction the textarea can be resized. |
| Size | Enum | input | no | Fluent Textarea size. |
| Rows | Whole.None | input | no | Visible text rows (native rows attribute). |
| MaxLength | Whole.None | input | no | Maximum character count (native maxLength attribute). |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnChange | common-event | Raised when the bound Value changes. |


## Parity

Status: verified · Bundle tier: none

Prop surface read from the installed react-textarea/react-field .d.ts (TextareaProps: appearance, resize, size, value; FieldProps: orientation, validationState, required, size). Fluent 2 guidance site was unreachable from this environment (DNS-blocked), so no divergence against it could be checked; see docs/adr/0007. Standalone Field is not a control: its label/hint/validation props are folded into this control (same as Input). Textarea is controlled via the bound Value; OnChange is the PCF common-event.

## Unmapped Fluent props

- `defaultValue`: Uncontrolled mode is meaningless in PCF; Value is always controlled.
- `root/textarea slot overrides`: Arbitrary slot props/render functions are not expressible in PCF.
- `as/ref`: Polymorphism and refs are not expressible; focus handled by host.

---
Generated from `specs/Textarea.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
