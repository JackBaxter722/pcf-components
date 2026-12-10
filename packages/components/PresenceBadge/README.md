# PresenceBadge

Wraps Fluent UI v9 PresenceBadge: a Badge variant showing a user's presence status.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-badge-presencebadge--default — see `parity/PresenceBadge.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Status | Enum | input | no | Real PresenceBadgeProps.status / PresenceBadgeStatus union, verified in the installed @fluentui/react-badge type declarations. |
| OutOfOffice | TwoOptions | input | no | Real PresenceBadgeProps.outOfOffice: combines with any status to show an out-of-office variant. |
| Size | Enum | input | no | Real PresenceBadgeProps.size (Pick<BadgeProps,'size'>). |

## Events

| Name | Manifest element | Description |
|---|---|---|
_none declared_


## Unmapped Fluent props

_none recorded yet_

---
Generated from `specs/PresenceBadge.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
