# PageHeader

Page header with optional back button, title, subtitle, status badge, metadata strip (plant, inspector, date) and action buttons.

![PageHeader screenshot](../../../docs/screenshots/PageHeader.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/PageHeader.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Title | SingleLine.Text | input | yes | Page title. |
| Subtitle | SingleLine.Text | input | no | Text under the title. |
| ShowBack | TwoOptions | input | no | Shows the back button. |
| BackLabel | SingleLine.Text | input | no | Back button text. |
| BadgeText | SingleLine.Text | input | no | Status badge text; hidden when empty. |
| BadgeColor | Enum | input | no | Status badge color. |
| BadgeAppearance | Enum | input | no | Status badge surface appearance. |
| BadgeShape | Enum | input | no | Status badge corner shape. |
| BadgeSize | Enum | input | no | Status badge size. |
| ShowDivider | TwoOptions | input | no | Shows a divider under the header. |
| ActionKey | SingleLine.Text | output | no | Key of the action button pressed last. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnBack | event | Raised when the back button is pressed. |
| OnAction | event | Raised when an action button is pressed (see ActionKey). |

## Datasets

### Meta

- `MetaLabel` (SingleLine.Text)
- `MetaValue` (SingleLine.Text)

### Actions

- `ActionKey` (SingleLine.Text)
- `ActionLabel` (SingleLine.Text)
- `ActionAppearance` (SingleLine.Text)
- `ActionDisabled` (TwoOptions)

## Parity

Status: verified · Bundle tier: none

Original composite control (no single Fluent Storybook story to verify against; storyIds is correctly empty). Checked PageHeader.tsx's Fluent usage against the published .d.ts: BadgeColor's 8 enum values exactly match BadgeProps.color; the back/action buttons' appearance values match ButtonProps.appearance; ShowDivider maps straight to Divider. The title now uses typographyStyles.title3 (its old hardcoded 24px/600 matched that preset exactly) and the meta strip's label/value use typographyStyles.caption1/caption1Strong (old 12px, regular/600), so they track the Fluent 2 type ramp instead of hardcoded px values. Meta and Actions were originally ofType Multiple (a JSON-array-in-a-string property); they are now real datasets, following the same shared-column convention already used by the dataset-template controls (Menu's Items, Nav's Items, etc. - see core/dataset.ts) so a maker binds a Power Fx Table instead of hand-authoring JSON. This is a breaking change to the two properties' names and types; ActionAppearance stays a free SingleLine.Text column (matching ButtonProps.appearance's 5 string values) rather than an Enum, since PCF dataset columns in this codebase are never declared as Enum (see Menu.Items for precedent). Added BadgeAppearance/BadgeShape/BadgeSize (react-badge .d.ts), previously hardcoded to appearance="filled" with Badge's own shape/size defaults; same enum values already verified for the standalone Badge control.

## Unmapped Fluent props

_none recorded yet_

---
Generated from `specs/PageHeader.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
