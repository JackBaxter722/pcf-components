# KPITile

A single KPI/stat tile: label, big value, optional icon and an optional up/down trend.

![KPITile screenshot](../../../docs/screenshots/KPITile.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/KPITile.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| IconName | SingleLine.Text | input | no | Icon shown above the label, from the shared icon registry (see Nav's ItemIconName for the list of names). Empty = no icon. |
| Label | SingleLine.Text | input | yes | The metric's name, e.g. "Open Work Orders". |
| Value | SingleLine.Text | input | yes | The metric's formatted value, e.g. "128" or "$42.3K". Format it yourself before passing it in. |
| Description | SingleLine.Text | input | no | Small supporting text under the value, e.g. "vs last week". |
| TrendValue | SingleLine.Text | input | no | Formatted trend delta, e.g. "+12%". Empty hides the trend row. |
| TrendDirection | Enum | input | no | Arrow shown next to TrendValue. |
| TrendSentiment | Enum | input | no | Color of TrendValue/arrow, independent of TrendDirection. |
| Size | Enum | input | no | Scales the value's typography. |
| Clickable | TwoOptions | input | no | Makes the tile a button that raises OnSelect; otherwise it's static. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when the tile is pressed (Clickable must be true). |


## Parity

Status: verified · Bundle tier: icons

Original composite control (no single Fluent Storybook story to verify against; storyIds is correctly empty). Value is plain text, not a number type, so the maker formats currency/percent/locale themselves (the same text-first design already used throughout this library, e.g. PageHeader/EmptyState) rather than this control re-implementing number formatting. TrendDirection (up/down/flat) and TrendSentiment (positive/negative/neutral) are deliberately independent: a KPI's direction does not always mean the same thing (rising revenue is good, rising open-incidents is bad), so sentiment alone drives the trend's color (success/danger/neutral tokens) while direction alone drives the arrow glyph. Trend arrows use plain ▲/▼/— glyphs rather than new Fluent icon imports, the same already-established workaround as MessageBar's ✕ dismiss glyph and AppHeader's ☰ menu glyph - this keeps the control's only icon import to IconName, reusing the shared curated icon registry (packages/core/icons.ts, ADR-0003) exactly as EmptyState/Nav already do. Clickable gates both the pointer cursor/button role and the OnSelect event: a non-interactive tile should not be focusable or show a hand cursor.

## Unmapped Fluent props

_none recorded yet_

---
Generated from `specs/KPITile.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
