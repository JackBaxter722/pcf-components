# Switch

Wraps Fluent UI v9 Switch.

![Switch screenshot](../../../docs/screenshots/Switch.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-switch--default — see `parity/Switch.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Label | SingleLine.Text | input | no | Switch label text. |
| Checked | TwoOptions | bound | no | The switch's checked (on/off) state. |
| LabelPosition | Enum | input | no | Position of the label relative to the switch. |
| Size | Enum | input | no | Size of the switch. |
| Disabled | TwoOptions | input | no | Maps to isControlDisabled when not otherwise bound. |
| DisabledFocusable | TwoOptions | input | no | When Disabled, keeps the switch focusable for a consistent tab order. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnChange | common-event | Raised when Checked changes. |


## Parity

Status: verified · Bundle tier: none

Checked against the live storybooks.fluentui.dev/react index (components-switch--default confirmed live) and the installed react-switch .d.ts. Unlike Checkbox, SwitchProps.checked is boolean only (no tri-state), so Checked maps cleanly as a bound property. Label/LabelPosition/Size/Disabled/DisabledFocusable map directly to SwitchProps.

## Unmapped Fluent props

- `as`: Polymorphism (rendering as a different element/component) is not expressible in PCF.
- `native input passthrough (required, name, value, aria-*)`: Only the explicitly modeled properties above are exposed; arbitrary HTML attribute passthrough isn't surfaced as PCF properties.

---
Generated from `specs/Switch.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
