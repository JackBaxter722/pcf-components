# InfoLabel

Wraps Fluent UI v9 InfoLabel: a Label paired with an InfoButton that discloses extra information in a popover.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-infolabel-infolabel--default — see `parity/InfoLabel.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Content | SingleLine.Text | input | yes | The label text (children) — InfoLabelProps's primary slot per the real ComponentProps<Partial<InfoLabelSlots>,'label'> type. |
| Info | Multiple | input | no | Plain-text content of the InfoButton's popover. Real InfoLabelProps.info accepts arbitrary JSX (Slot<typeof PopoverSurface>); only plain text is supported here (see unmappedProps). |
| Size | Enum | input | no | Real InfoLabelProps.size, passed through to the inner Label and InfoButton. |
| Required | TwoOptions | input | no | Passed through to the inner Label's required indicator. |

## Events

| Name | Manifest element | Description |
|---|---|---|
_none declared_


## Unmapped Fluent props

- `info (rich JSX content)`: InfoLabelProps.info/InfoButtonProps.info render arbitrary JSX inside a PopoverSurface; only a plain-text paragraph is exposed as the Info property, since arbitrary canvas content can't be hosted inside the popover.

---
Generated from `specs/InfoLabel.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
