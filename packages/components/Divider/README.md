# Divider

Wraps Fluent UI v9 Divider.

![Divider screenshot](../../../docs/screenshots/Divider.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-divider--default — see `parity/Divider.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Content | SingleLine.Text | input | no | Optional text shown inline on the divider line (e.g. "OR"). |
| AlignContent | Enum | input | no | Alignment of Content within the divider. |
| Appearance | Enum | input | no | Fluent Divider appearance. |
| Vertical | TwoOptions | input | no | Renders the divider vertically instead of horizontally. |
| Inset | TwoOptions | input | no | Adds padding to the beginning and end of the divider. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
_none declared_


## Parity

Status: verified · Bundle tier: none

Checked against the live storybooks.fluentui.dev/react index (components-divider--default confirmed live) and the installed react-divider .d.ts. Divider is purely presentational (no DividerProps callback exists), so this control declares no events. Content/AlignContent/Appearance/Vertical/Inset map directly to DividerProps; Content maps to the divider's children (the text shown inline on the line, e.g. "OR").

## Unmapped Fluent props

- `as`: Polymorphism (rendering as a different element/component) is not expressible in PCF.

---
Generated from `specs/Divider.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
