# Badge

Wraps Fluent UI v9 Badge.

![Badge screenshot](../../../docs/screenshots/Badge.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-badge-badge--default — see `parity/Badge.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Content | SingleLine.Text | input | no | Badge text/content. |
| Appearance | Enum | input | no | Fluent Badge appearance. |
| Color | Enum | input | no | Fluent Badge color. |
| Shape | Enum | input | no | Fluent Badge shape. |
| Size | Enum | input | no | Fluent Badge size. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
_none declared_


## Parity

Status: verified · Bundle tier: none

Checked against the live storybooks.fluentui.dev/react index (components-badge-badge--default confirmed live, nested under the Badge/Badge story group) and the installed react-badge .d.ts. Badge is purely presentational (no callback prop), so this control declares no events. Content maps to the root slot's children; Appearance/Color/Shape/Size map directly to BadgeProps. The icon slot and IconPosition are deferred (see unmappedProps), same as Button's own deferred icon slot.

## Unmapped Fluent props

- `as`: Polymorphism (rendering as a different element/component) is not expressible in PCF.
- `icon / iconPosition`: Deferred to an icon-registry pass, same as Button's own deferred icon slot; not in this spec's first cut.

---
Generated from `specs/Badge.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
