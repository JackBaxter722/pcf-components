# SectionHeader

Section heading with description, optional count badge, optional action link and divider.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/SectionHeader.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Title | SingleLine.Text | input | yes | Section title. |
| Description | SingleLine.Text | input | no | Text under the title. |
| Size | Enum | input | no | Heading size. |
| Count | Whole.None | input | no | Count shown in a badge next to the title; hidden when empty. |
| ActionLabel | SingleLine.Text | input | no | Action link text; hidden when empty. |
| ShowDivider | TwoOptions | input | no | Shows a divider under the header. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnAction | event | Raised when the action link is pressed. |


## Parity

Status: unverified · Bundle tier: none

_no notes recorded_

## Unmapped Fluent props

_none recorded yet_

---
Generated from `specs/SectionHeader.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
