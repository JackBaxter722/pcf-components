# CounterBadge

Wraps Fluent UI v9 CounterBadge: a Badge variant for displaying a numeric count.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-badge-counterbadge--default — see `parity/CounterBadge.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Count | Whole.None | input | no | Real CounterBadgeProps.count, verified in the installed @fluentui/react-badge type declarations. |
| Appearance | Enum | input | no | Real CounterBadgeProps.appearance (narrower than Badge's: filled/ghost only). |
| Color | Enum | input | no | Real CounterBadgeProps.color (narrower than Badge's: Extract<BadgeProps['color'], 'brand'|'danger'|'important'|'informative'>). |
| Shape | Enum | input | no | Real CounterBadgeProps.shape (narrower than Badge's: circular/rounded only). |
| Size | Enum | input | no | Inherited from BadgeProps.size. |
| Dot | TwoOptions | input | no | Real CounterBadgeProps.dot: shows a dot without the count. |
| ShowZero | TwoOptions | input | no | Real CounterBadgeProps.showZero. |
| OverflowCount | Whole.None | input | no | Real CounterBadgeProps.overflowCount: max number displayed before overflow formatting. |

## Events

| Name | Manifest element | Description |
|---|---|---|
_none declared_


## Unmapped Fluent props

_none recorded yet_

---
Generated from `specs/CounterBadge.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
