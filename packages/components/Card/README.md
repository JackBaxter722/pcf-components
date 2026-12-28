# Card

A generic content card for card-grid layouts: icon, title, subtitle, body text, a status badge and up to two action buttons.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/Card.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Appearance | Enum | input | no | Card surface appearance. |
| Orientation | Enum | input | no | Card layout direction. |
| Size | Enum | input | no | Card padding/gap size. |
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
| FocusMode | Enum | input | no | Keyboard focus/tab behavior for the card and its nested action buttons. |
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

Original composite control (no single Fluent Storybook story to verify against; storyIds is correctly empty). PCF has no slot/children mechanism for a field-template control to host other, arbitrary canvas controls inside itself, so - like PageHeader/EmptyState - this exposes a fixed set of named content properties instead of a generic container. Built on Fluent's own Card primitive (@fluentui/react-components@9.46.2) for the elevated/outline surface, plus the same BadgeColor 8-value enum already verified for PageHeader's BadgeText/BadgeColor and the same PrimaryActionLabel/SecondaryActionLabel two-fixed-slot convention already verified for EmptyState. Body is ofType Multiple (the same multi-line text convention already used for JSON array properties like PageHeader's Actions/Meta, here used for plain prose instead of JSON) so a maker can enter a multi-line description in Power Apps Studio's text box. Clickable makes the whole card a button that raises the reserved OnSelect event; the two action buttons call event.stopPropagation() so pressing one does not also raise OnSelect for the card. Follow-up pass renaming this control from CardTile to Card and auditing it against the real Card stories (storybooks.fluentui.dev's SPA still isn't readable directly; .stories.tsx source on github.com/microsoft/fluentui was read instead, same fallback used for every other control). Added three real, previously-unmapped native Card props as straightforward enums: Appearance (filled/filled-alternative/outline/subtle), Orientation (vertical/horizontal) and Size (small/medium/large) - CardOrientation.stories.tsx, CardSize.stories.tsx and CardAppearance.stories.tsx confirmed each is a plain, independent prop with no interaction with Clickable. Also wired the canvas's own control-disabled state into Card's native disabled prop (useCardBase_unstable sets aria-disabled and drops onClick when disabled=true), matching the convention already used elsewhere in this repo. CardSelectable.stories.tsx/CardSelectableIndicator.stories.tsx show a second, independent selection mechanism (selected/defaultSelected/onSelectionChange, optionally with a floatingAction checkbox overlay) - deliberately NOT added: this control's own Clickable+OnSelect already serves the 'whole card is a single activation target' use case, and layering Fluent's own toggle-selection state on top would be a second, competing meaning for the same click with no clear way to expose both from one PCF control. CardFocusMode.stories.tsx/useCard.js confirmed Fluent's own interactive Card actually uses role="group" with a tabster focusable-group (not role="button") plus a nested Button as the real activation target - this control's existing role="button" design predates that guidance and, per the prior session's guidanceNotes, is a deliberate, already-reviewed choice that is not being redesigned here. CardTemplates.stories.tsx and the CardPreview/CardHeader/ CardFooter subcomponents remain unmapped for the same reason already given below (no arbitrary-slot mechanism in PCF). Added FocusMode (off/no-tab/tab-exit/tab-only, CardFocusMode.stories.tsx) as a plain passthrough to Card.focusMode: it is independently useful for keyboard navigation between this card and its own nested PrimaryAction/SecondaryAction buttons (tabster focusable-group behavior per useCard.js), separate from the already-reviewed decision not to redesign Clickable/OnSelect around Fluent's nested-button activation-target pattern.

## Unmapped Fluent props

- `Arbitrary child content`: PCF field-template controls have no slot/children mechanism to host other canvas controls; this control exposes fixed named content properties instead.
- `selected / defaultSelected / onSelectionChange / floatingAction checkbox`: A second, independently-toggled selection state on top of the single click target Clickable+OnSelect already provides; not added to avoid two competing meanings for one click.
- `CardHeader / CardPreview / CardFooter subcomponents, Templates`: Composable child slots; this control already exposes a fixed set of named content properties instead (same reasoning as the existing 'Arbitrary child content' entry).

---
Generated from `specs/Card.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
