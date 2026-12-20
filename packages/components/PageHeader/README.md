# PageHeader

Page header with optional back button, title, subtitle, status badge, metadata strip (plant, inspector, date) and action buttons.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/PageHeader.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Title | SingleLine.Text | input | yes | Page title. |
| Subtitle | SingleLine.Text | input | no | Text under the title. |
| Meta | Multiple | input | no | JSON array of { label, value } shown as a metadata strip. |
| Actions | Multiple | input | no | JSON array of { key, label, appearance, disabled } buttons. |
| ShowBack | TwoOptions | input | no | Shows the back button. |
| BackLabel | SingleLine.Text | input | no | Back button text. |
| BadgeText | SingleLine.Text | input | no | Status badge text; hidden when empty. |
| BadgeColor | Enum | input | no | Status badge color. |
| ShowDivider | TwoOptions | input | no | Shows a divider under the header. |
| ActionKey | SingleLine.Text | output | no | Key of the action button pressed last. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnBack | event | Raised when the back button is pressed. |
| OnAction | event | Raised when an action button is pressed (see ActionKey). |


## Parity

Status: verified · Bundle tier: none

Original composite control (no single Fluent Storybook story to verify against; storyIds is correctly empty). Checked PageHeader.tsx's Fluent usage against the published .d.ts: BadgeColor's 8 enum values exactly match BadgeProps.color; the back/action buttons' appearance values match ButtonProps.appearance; ShowDivider maps straight to Divider. The title now uses typographyStyles.title3 (its old hardcoded 24px/600 matched that preset exactly) and the meta strip's label/value use typographyStyles.caption1/caption1Strong (old 12px, regular/600), so they track the Fluent 2 type ramp instead of hardcoded px values.

## Unmapped Fluent props

_none recorded yet_

---
Generated from `specs/PageHeader.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
