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

Status: unverified · Bundle tier: none

_no notes recorded_

## Unmapped Fluent props

_none recorded yet_

---
Generated from `specs/PageHeader.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
