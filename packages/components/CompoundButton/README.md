# CompoundButton

Wraps Fluent UI v9 CompoundButton (a Button with a secondary line of descriptive text).

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-button-compoundbutton--default — see `parity/CompoundButton.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Label | SingleLine.Text | input | yes | Primary button text (children). |
| SecondaryContent | SingleLine.Text | input | no | Second line of text describing the action this button takes. Real CompoundButtonSlots.secondaryContent slot, verified in the installed @fluentui/react-button 9.x type declarations. |
| Appearance | Enum | input | no | Fluent CompoundButton appearance (Pick<ButtonProps, 'appearance'>). |
| Shape | Enum | input | no | Fluent CompoundButton shape. |
| Size | Enum | input | no | Fluent CompoundButton size. |
| Disabled | TwoOptions | input | no | Maps to isControlDisabled when not otherwise bound. |
| DisabledFocusable | TwoOptions | input | no | Keeps the button focusable while disabled. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when the button is activated. |


## Unmapped Fluent props

- `as`: Polymorphism is not expressible in PCF.
- `icon`: Deferred to Phase 2 icon-registry pass (ADR-0003).
- `iconPosition`: Meaningless without the deferred icon prop; deferred alongside it.

---
Generated from `specs/CompoundButton.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
