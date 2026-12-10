# Label

Wraps Fluent UI v9 Label: a title/name for another component.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-label-label--default — see `parity/Label.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Content | SingleLine.Text | input | yes | Label text (children). |
| Size | Enum | input | no | Real LabelProps.size, verified in the installed @fluentui/react-label type declarations. |
| Weight | Enum | input | no | Real LabelProps.weight. |
| Disabled | TwoOptions | input | no | Real LabelProps.disabled. |
| Required | TwoOptions | input | no | Real LabelProps.required (boolean form only here — shows the default asterisk indicator). |

## Events

| Name | Manifest element | Description |
|---|---|---|
_none declared_


## Unmapped Fluent props

- `required (string/slot content form)`: LabelProps.required accepts boolean | Slot<'span'>; only the boolean (default asterisk) form is exposed, since arbitrary slot content isn't expressible in PCF.

---
Generated from `specs/Label.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
