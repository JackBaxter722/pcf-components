# MenuButton

Wraps Fluent UI v9 MenuButton (a button with a trailing chevron, used to disclose a menu).

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-button-menubutton--default — see `parity/MenuButton.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Label | SingleLine.Text | input | yes | Button text (children). |
| Appearance | Enum | input | no | Fluent MenuButton appearance (Pick<ButtonProps, 'appearance'>). |
| Shape | Enum | input | no | Fluent MenuButton shape. |
| Size | Enum | input | no | Fluent MenuButton size. |
| Disabled | TwoOptions | input | no | Maps to isControlDisabled when not otherwise bound. |
| DisabledFocusable | TwoOptions | input | no | Keeps the button focusable while disabled. |
| Open | TwoOptions | output | no | Disclosure state output, per the brief's container pattern (docs/container-pattern.md): this control renders only the MenuButton chrome, not an actual Fluent Menu/MenuList (arbitrary canvas children can't be hosted inside one). A maker shows/hides their own canvas-positioned menu content using this output plus OnOpenChange. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnOpenChange | event | Raised on every click, toggling the Open output. Not a PCF-reserved common-event name (ADR-0006/ADR-0005), so declared as a custom <event>. |


## Unmapped Fluent props

- `as`: Polymorphism is not expressible in PCF.
- `icon`: Deferred to Phase 2 icon-registry pass (ADR-0003).
- `menuIcon`: The chevron icon itself is always rendered by Fluent's MenuButton default; a custom menuIcon slot is deferred alongside the general icon-registry pass.
- `actual Menu/MenuList content`: A real Storybook MenuButton story pairs it with <Menu><MenuTrigger><MenuButton/></MenuTrigger><MenuList>...</MenuList></Menu>. PCF can't host arbitrary canvas children inside a Fluent MenuList, so this control renders only the button chrome and exposes Open/OnOpenChange (brief section 5 container pattern) for the maker to drive their own menu surface.

---
Generated from `specs/MenuButton.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
