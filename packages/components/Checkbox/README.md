# Checkbox

Wraps Fluent UI v9 Checkbox.

![Checkbox screenshot](../../../docs/screenshots/Checkbox.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-checkbox--default — see `parity/Checkbox.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Label | SingleLine.Text | input | no | Checkbox label text. |
| Checked | TwoOptions | bound | no | The checkbox's checked state (boolean only; see unmappedProps for the tri-state 'mixed' value). |
| LabelPosition | Enum | input | no | Position of the label relative to the checkbox indicator. |
| Shape | Enum | input | no | Shape of the checkbox indicator. |
| Size | Enum | input | no | Size of the checkbox indicator. |
| Disabled | TwoOptions | input | no | Maps to isControlDisabled when not otherwise bound. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnChange | common-event | Raised when Checked changes. |


## Parity

Status: verified · Bundle tier: none

Checked against the live storybooks.fluentui.dev/react index (components-checkbox--default confirmed live) and the installed react-checkbox@9.6.7 .d.ts. CheckboxProps.checked is 'mixed' | boolean; PCF's TwoOptions is boolean-only, so the tri-state 'mixed' value isn't modeled (see unmappedProps). Checked is a bound property (two-way, same pattern as Input's Value) so canvas-app formulas can both read and set it. Label/LabelPosition/Shape/Size/Disabled map directly to CheckboxProps.

## Unmapped Fluent props

- `as`: Polymorphism (rendering as a different element/component) is not expressible in PCF.
- `checked: 'mixed' (tri-state/indeterminate)`: PCF's TwoOptions is boolean only; Checked models only true/false, not the indeterminate 'mixed' value.
- `native input passthrough (required, name, value, aria-*)`: Only the explicitly modeled properties above are exposed; arbitrary HTML attribute passthrough isn't surfaced as PCF properties.

---
Generated from `specs/Checkbox.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
