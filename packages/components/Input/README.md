# Input

Wraps Fluent UI v9 Input as a bound text field.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-input-input--default — see `parity/Input.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Value | SingleLine.Text | bound | yes | The field's bound text value. |
| Placeholder | SingleLine.Text | input | no | Placeholder text. |
| Size | Enum | input | no | Fluent Input size. |
| Required | TwoOptions | input | no | Field wrapper's required indicator. |
| ValidationMessage | SingleLine.Text | input | no | Field wrapper's validation message. |
| ValidationState | Enum | input | no | Field wrapper's validation state. |
| Appearance | Enum | input | no | Verified against the real InputProps type (@fluentui/react-input, installed): filled-darker-shadow/filled-lighter-shadow are marked deprecated in that type's own doc comment but still included below since they're still valid values today. |
| InputType | Enum | input | no | Maps to the real InputProps 'type' field (renamed to avoid colliding with PCF's own 'type' concept). |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnChange | common-event | Raised when the bound Value changes (also drives notifyOutputChanged for the Value output). |


## Unmapped Fluent props

- `contentBefore/contentAfter`: Arbitrary React-node slots aren't expressible; deferred to icon-registry IconName props in a later pass.
- `type (date/datetime-local/month/time/week)`: Date/time input types are better served by Fluent's dedicated DatePicker/TimePicker controls (ADR-0002 notes these live in separate pre-1.0 packages); excluded from InputType to avoid a half-supported browser-native date widget.

---
Generated from `specs/Input.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
