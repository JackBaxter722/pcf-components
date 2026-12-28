# Field

A bound text field, built like Input, that also supports an info button next to its label (via InfoLabel) - the one feature none of the other field-template controls expose.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-field--default, components-field--info — see `parity/Field.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Value | SingleLine.Text | bound | yes | The field's bound text value. |
| Placeholder | SingleLine.Text | input | no | Placeholder text. |
| Size | Enum | input | no | Fluent Input size. |
| Label | SingleLine.Text | input | no | Field label. |
| Info | SingleLine.Text | input | no | Tooltip text shown via an info button next to the label; the label renders as plain text when this is empty. |
| Hint | SingleLine.Text | input | no | Field hint text shown under the control. |
| Required | TwoOptions | input | no | Field wrapper's required indicator. |
| ValidationMessage | SingleLine.Text | input | no | Field wrapper's validation message. |
| ValidationState | Enum | input | no | Field wrapper's validation state. |
| Appearance | Enum | input | no | Fluent Input visual style. |
| Type | Enum | input | no | Native input type. |
| Orientation | Enum | input | no | Label placement relative to the control. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnChange | common-event | Raised when the bound Value changes (also drives notifyOutputChanged for the Value output). |


## Parity

Status: verified · Bundle tier: none

docs/adr/0007 and packages/core/field.ts record a deliberate prior decision not to build a standalone Field control, reasoning that PCF has no children slot so Field only makes sense composed into a real control (Input, Textarea, Dropdown, ...). That reasoning still holds for Field's generic 'wrap any control' shape (FieldRenderFunction.stories.tsx, FieldComponentExamples.stories.tsx - arbitrary children are still not expressible in PCF). What was missing was a single real, reusable feature none of the existing field-template controls exposed: FieldInfo.stories.tsx shows Fluent's own real pattern for an info button next to a label - replacing Field's label slot with InfoLabel (@fluentui/react-infolabel), passing it an info tooltip. This control is Input's own, already-verified shape (Field wraps a plain Input; Value/Placeholder/Size/Appearance/Type map to InputProps, Label/Hint/Required/ValidationMessage/ValidationState/Orientation map to FieldProps, same as specs/Input.json) plus one new property, Info: when non-blank, the label slot is swapped for InfoLabel with that text as its popover content; when blank, Field's own plain Label slot renders exactly as it does for every other field-template control, so this is purely additive. FieldHorizontal/FieldRequired/FieldSize/FieldValidationMessage/FieldHint/FieldDisabled were all already covered via the shared fieldProps() helper (the same checks already done for Input/Textarea/Dropdown/RadioGroup).

## Unmapped Fluent props

- `children as a render function / arbitrary control composition`: PCF has no children slot (docs/adr/0007); this control hosts a fixed Input, the one shape Field can take in PCF.
- `contentBefore/contentAfter`: Arbitrary React-node slots aren't expressible; same exclusion already made for Input.
- `appearance (filled-darker-shadow/filled-lighter-shadow)`: Deprecated InputProps values, excluded from the Appearance enum, same exclusion already made for Input.

---
Generated from `specs/Field.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
