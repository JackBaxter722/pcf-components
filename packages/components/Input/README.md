# Input

Wraps Fluent UI v9 Input as a bound text field.

![Input screenshot](../../../docs/screenshots/Input.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-input--default — see `parity/Input.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Value | SingleLine.Text | bound | yes | The field's bound text value. |
| Placeholder | SingleLine.Text | input | no | Placeholder text. |
| Size | Enum | input | no | Fluent Input size. |
| Label | SingleLine.Text | input | no | Field label. |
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

Checked against the live storybooks.fluentui.dev/react index (actual story ID is components-input--default; the spec's storyIds entry components-input-input--default was wrong and is fixed here) and the published react-input@9.8.10 / react-field@9.5.7 .d.ts. This control composites Input inside Field: Value/Placeholder/Size/Appearance/Type map to InputProps (value, placeholder via native passthrough, size, appearance, type); Label/Hint/Required/ValidationMessage/ValidationState/Orientation map to the wrapping FieldProps, not InputProps itself. Appearance excludes InputProps' deprecated filled-darker-shadow/filled-lighter-shadow values. Fixed during the Fluent-docs audit: Input previously had no Label property at all, the only field-template control in the repo without one -- Fluent's own InputBestPractices.md says to 'keep a persistent visible label' and not treat a placeholder as a replacement for one; Label/Hint/Orientation are now wired through the same shared fieldProps() helper Textarea/Dropdown/RadioGroup use, which also fixed Input into the hint-vs-validationMessage precedence rule (packages/core/field.ts) rather than ever showing both at once.

## Unmapped Fluent props

- `contentBefore/contentAfter`: Arbitrary React-node slots aren't expressible; deferred to icon-registry IconName props in a later pass.
- `appearance (filled-darker-shadow/filled-lighter-shadow)`: Deprecated InputProps values, excluded from the Appearance enum.

---
Generated from `specs/Input.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
