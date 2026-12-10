# Button

Wraps Fluent UI v9 Button.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-button-button--default — see `parity/Button.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Label | SingleLine.Text | input | yes | Button text. |
| Appearance | Enum | input | no | Fluent Button appearance. |
| Shape | Enum | input | no | Fluent Button shape. |
| Disabled | TwoOptions | input | no | Maps to isControlDisabled when not otherwise bound. |
| Size | Enum | input | no | Fluent Button size. Verified against the real ButtonProps type (@fluentui/react-button 9.x, installed): 'small' | 'medium' | 'large'. |
| DisabledFocusable | TwoOptions | input | no | Keeps the button focusable (for consistent tab order) while still disabled. Real ButtonProps field, verified in the installed type declarations. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when the button is activated. |


## Unmapped Fluent props

- `as`: Polymorphism (rendering as a different element/component) is not expressible in PCF.
- `icon`: Deferred to Phase 2 icon-registry pass; not in this spec's first cut.
- `iconPosition`: Meaningless without the deferred icon prop (ADR-0003) — deferred alongside it to Phase 2.

---
Generated from `specs/Button.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
