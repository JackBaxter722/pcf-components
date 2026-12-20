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
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when the button is activated. |


## Parity

Status: verified · Bundle tier: none

Checked against the live storybooks.fluentui.dev/react index and the published react-button@9.11.4 .d.ts (ButtonProps: appearance, disabled, disabledFocusable, iconPosition, shape, size; slots root/icon). Label maps to the root slot's children; Appearance, Shape and Disabled map directly. Size, disabledFocusable and iconPosition are not exposed (see unmappedProps). Story ID confirmed live as components-button-button--default.

## Unmapped Fluent props

- `as`: Polymorphism (rendering as a different element/component) is not expressible in PCF.
- `icon`: Deferred to Phase 2 icon-registry pass; not in this spec's first cut.
- `iconPosition`: Tied to the deferred icon slot; deferred alongside it.
- `size`: small/medium/large sizing not exposed; not in this spec's first cut.
- `disabledFocusable`: Keep-focusable-while-disabled a11y pattern not exposed.

---
Generated from `specs/Button.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
