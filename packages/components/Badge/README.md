# Badge

Wraps Fluent UI v9 Badge: a short status or category indicator.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-badge-badge--default — see `parity/Badge.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Label | SingleLine.Text | input | no | Badge content (children). Badges are usually short (a number, short word or single icon). |
| Appearance | Enum | input | no | Real BadgeProps.appearance, verified in the installed @fluentui/react-badge type declarations. |
| Color | Enum | input | no | Real BadgeProps.color. |
| Shape | Enum | input | no | Real BadgeProps.shape. |
| Size | Enum | input | no | Real BadgeProps.size. |

## Events

| Name | Manifest element | Description |
|---|---|---|
_none declared_


## Unmapped Fluent props

- `icon`: Deferred to Phase 2 icon-registry pass (ADR-0003).
- `iconPosition`: Meaningless without the deferred icon prop; deferred alongside it.

---
Generated from `specs/Badge.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
