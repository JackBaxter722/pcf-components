# ToggleButton

Wraps Fluent UI v9 ToggleButton: a button that toggles between two states when triggered.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-button-togglebutton--default — see `parity/ToggleButton.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Label | SingleLine.Text | input | yes | Button text (children). |
| Checked | TwoOptions | bound | yes | The controlled checked state (real ToggleButtonProps.checked, verified in the installed type declarations). |
| Appearance | Enum | input | no | Fluent ToggleButton appearance (ToggleButtonProps extends ButtonProps). |
| Shape | Enum | input | no | Fluent ToggleButton shape. |
| Size | Enum | input | no | Fluent ToggleButton size. |
| IsAccessible | TwoOptions | input | no | Real ToggleButtonProps.isAccessible: uses alternate selected styles with adequate contrast, verified in the installed type declarations. |
| Disabled | TwoOptions | input | no | Maps to isControlDisabled when not otherwise bound. |
| DisabledFocusable | TwoOptions | input | no | Keeps the button focusable while disabled. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnChange | common-event | Raised when Checked changes (also drives notifyOutputChanged for the Checked output). |


## Unmapped Fluent props

- `as`: Polymorphism is not expressible in PCF.
- `icon`: Deferred to Phase 2 icon-registry pass (ADR-0003).
- `iconPosition`: Meaningless without the deferred icon prop; deferred alongside it.
- `defaultChecked`: PCF has no uncontrolled/default-value concept distinct from the bound property's own default-value; Checked covers this.

---
Generated from `specs/ToggleButton.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
