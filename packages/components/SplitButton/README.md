# SplitButton

Wraps Fluent UI v9 SplitButton: a primary-action button and menu-disclosure button grouped together.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-button-splitbutton--default — see `parity/SplitButton.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Label | SingleLine.Text | input | yes | Primary action button text. |
| Appearance | Enum | input | no | Fluent SplitButton appearance (Omit<ButtonProps,...>&Omit<MenuButtonProps,...>). |
| Shape | Enum | input | no | Fluent SplitButton shape. |
| Size | Enum | input | no | Fluent SplitButton size. |
| Disabled | TwoOptions | input | no | Maps to isControlDisabled when not otherwise bound. |
| DisabledFocusable | TwoOptions | input | no | Keeps both parts focusable while disabled. |
| Open | TwoOptions | output | no | Disclosure state output for the menu-button half (brief container pattern); see MenuButton spec for the same reasoning. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when the primary action part is activated. |
| OnOpenChange | event | Raised when the menu-disclosure part is activated, toggling the Open output. |


## Unmapped Fluent props

- `as`: Polymorphism is not expressible in PCF.
- `icon / menuIcon`: Deferred to Phase 2 icon-registry pass (ADR-0003).
- `actual Menu/MenuList content`: Same gap as MenuButton: PCF can't host arbitrary canvas children inside a Fluent MenuList. Open/OnOpenChange let the maker drive their own menu surface.

---
Generated from `specs/SplitButton.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
