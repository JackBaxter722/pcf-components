# EmptyState

Placeholder content for an empty list/grid/search result: icon, title, description and up to two action buttons.

![EmptyState screenshot](../../../docs/screenshots/EmptyState.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/EmptyState.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| IconName | SingleLine.Text | input | no | Icon shown above the title, from the shared icon registry (see Nav's ItemIconName for the list of names). Empty = no icon. |
| Title | SingleLine.Text | input | yes | Primary message, e.g. "No records found". |
| Description | SingleLine.Text | input | no | Supporting text under the title. |
| Size | Enum | input | no | Scales the icon and title. |
| PrimaryActionLabel | SingleLine.Text | input | no | Primary action button text; hidden when empty. |
| PrimaryActionDisabled | TwoOptions | input | no | Disables the primary action button. |
| SecondaryActionLabel | SingleLine.Text | input | no | Secondary action button text; hidden when empty. |
| SecondaryActionDisabled | TwoOptions | input | no | Disables the secondary action button. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnPrimaryAction | event | Raised when the primary action button is pressed. |
| OnSecondaryAction | event | Raised when the secondary action button is pressed. |


## Parity

Status: verified · Bundle tier: icons

Original composite control (no single Fluent Storybook story to verify against; storyIds is correctly empty; there is no EmptyState export anywhere in the installed @fluentui/react-components@9.46.2 .d.ts, confirmed by grep). Built from Button and typographyStyles (@fluentui/react-components@9.46.2) plus the shared curated icon registry (packages/core/icons.ts, ADR-0003) - IconName reuses the exact same registry and unknown-name-renders-nothing behaviour as Nav's ItemIconName, so this control adds zero new icon imports. The registry's icons are fixed at 20px (createFluentIcon bakes width/height as literal SVG attributes, verified by reading @fluentui/react-icons/lib/utils/createFluentIcon.js - NOT em-relative, so a larger font-size on a wrapper would not scale them); this control instead sets explicit width/height/color via an inline style on the icon element itself, which is plain CSS and overrides the SVG's own presentation attributes. Size scales the icon's pixel dimensions (24/32/40) and the title's typographyStyles preset (base1Strong/subtitle2/subtitle1) together. PrimaryActionLabel/SecondaryActionLabel are two fixed, independently-labelled slots (not PageHeader's arbitrary Actions JSON array) since an empty state has at most one primary and one secondary action by convention; each fires its own named event so a maker wires two separate Power Fx formulas instead of switching on a shared key.

## Unmapped Fluent props

_none recorded yet_

---
Generated from `specs/EmptyState.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
