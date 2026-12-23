# CardTile

A generic content card for card-grid layouts: icon, title, subtitle, body text, a status badge and up to two action buttons.

![CardTile screenshot](../../../docs/screenshots/CardTile.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/CardTile.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| IconName | SingleLine.Text | input | no | Icon shown next to the title, from the shared icon registry (see Nav's ItemIconName for the list of names). Empty = no icon. |
| Title | SingleLine.Text | input | yes | Card title. |
| Subtitle | SingleLine.Text | input | no | Text under the title. |
| Body | Multiple | input | no | Multi-line body text. |
| BadgeText | SingleLine.Text | input | no | Status badge text; hidden when empty. |
| BadgeColor | Enum | input | no | Status badge color. |
| PrimaryActionLabel | SingleLine.Text | input | no | Primary action button text; hidden when empty. |
| PrimaryActionDisabled | TwoOptions | input | no | Disables the primary action button. |
| SecondaryActionLabel | SingleLine.Text | input | no | Secondary action button text; hidden when empty. |
| SecondaryActionDisabled | TwoOptions | input | no | Disables the secondary action button. |
| Clickable | TwoOptions | input | no | Makes the whole card a button that raises OnSelect; otherwise it's static. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when the card is pressed (Clickable must be true). |
| OnPrimaryAction | event | Raised when the primary action button is pressed. |
| OnSecondaryAction | event | Raised when the secondary action button is pressed. |


## Parity

Status: verified · Bundle tier: icons

Original composite control (no single Fluent Storybook story to verify against; storyIds is correctly empty). PCF has no slot/children mechanism for a field-template control to host other, arbitrary canvas controls inside itself, so - like PageHeader/EmptyState - this exposes a fixed set of named content properties instead of a generic container. Built on Fluent's own Card primitive (@fluentui/react-components@9.46.2) for the elevated/outline surface, plus the same BadgeColor 8-value enum already verified for PageHeader's BadgeText/BadgeColor and the same PrimaryActionLabel/SecondaryActionLabel two-fixed-slot convention already verified for EmptyState. Body is ofType Multiple (the same multi-line text convention already used for JSON array properties like PageHeader's Actions/Meta, here used for plain prose instead of JSON) so a maker can enter a multi-line description in Power Apps Studio's text box. Clickable makes the whole card a button that raises the reserved OnSelect event; the two action buttons call event.stopPropagation() so pressing one does not also raise OnSelect for the card.

## Unmapped Fluent props

- `Arbitrary child content`: PCF field-template controls have no slot/children mechanism to host other canvas controls; this control exposes fixed named content properties instead.

---
Generated from `specs/CardTile.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
