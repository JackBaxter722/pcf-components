# ProfileCard

A person summary card: Avatar (name/image/color/size, optional presence dot), name, secondary text, a status badge and a row of action buttons (icon and/or label), for assignees, contacts, authors and similar "who" summaries.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/ProfileCard.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Name | SingleLine.Text | input | yes | Person's name; also used to derive Avatar initials and (with Color=colorful) its color. |
| Secondary | SingleLine.Text | input | no | Text under the name (e.g. title or role). |
| ImageUrl | SingleLine.Text | input | no | Avatar photo URL; falls back to initials when empty or failing to load. |
| Color | Enum | input | no | Avatar color. |
| Size | Whole.None | input | no | Avatar size in px: 16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 96, 120 or 128. |
| PresenceStatus | Enum | input | no | Presence dot on the avatar; 'none' hides it. |
| BadgeText | SingleLine.Text | input | no | Status badge text; hidden when empty. |
| BadgeColor | Enum | input | no | Status badge color. |
| BadgeAppearance | Enum | input | no | Status badge surface appearance. |
| BadgeShape | Enum | input | no | Status badge corner shape. |
| BadgeSize | Enum | input | no | Status badge size. |
| Clickable | TwoOptions | input | no | Makes the whole card a button that raises OnSelect; otherwise it's static. |
| ActionKey | SingleLine.Text | output | no | Key of the action button pressed last. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when the card is pressed (Clickable must be true). |
| OnAction | event | Raised when an action button is pressed (see ActionKey). |

## Datasets

### Actions

- `ActionKey` (SingleLine.Text)
- `ActionLabel` (SingleLine.Text)
- `ActionIconName` (SingleLine.Text)
- `ActionDisabled` (TwoOptions)

## Parity

Status: verified · Bundle tier: icons

Original composite control (no single Fluent Storybook story to verify against; storyIds is correctly empty). Avatar's Color/Size enums are exactly AvatarGroup's own (already verified there against react-avatar's AvatarNamedColor/AvatarSize unions): Color is neutral|brand|colorful|one of 29 named colors (default colorful, matching Avatar's own default), Size is one of the 14 AvatarSize values (16..128, default 48 — Avatar's own documented default per avatar.types.js). Fluent derives initials from Name itself; no separate initials override is exposed. PresenceStatus maps to Avatar's badge slot (badge={{status}}), using PresenceBadgeStatus's exact 8 values (busy|out-of-office|away|available|offline|do-not-disturb|unknown|blocked, confirmed in react-badge's index.d.ts) plus an extra 'none' to mean no badge at all (badge slot omitted). BadgeText/BadgeColor reuse the same BadgeColor 8-value enum already verified for Card/PageHeader. Actions is a dataset (ActionKey/ActionLabel/ActionIconName/ActionDisabled) following the same shared-column convention as PageHeader's Actions and Toolbar's Items (see core/dataset.ts); when ActionIconName is set the button renders icon-only with ActionLabel as its aria-label, otherwise ActionLabel is the button's visible text (the same icon-only-needs-an-accessible-name pattern already used for Drawer's close button). Clickable makes the whole card a button that raises the reserved OnSelect event, reusing the exact keyboard-accessible div[role=button] recipe already fixed for Card (onKeyDown for Enter/Space, guarded by e.target === e.currentTarget so pressing an action button doesn't also fire OnSelect); action buttons additionally call event.stopPropagation() for the same reason, matching Card's PrimaryAction/SecondaryAction buttons. Added BadgeAppearance/BadgeShape/BadgeSize (react-badge .d.ts), previously hardcoded to Badge defaults; same enum values already verified for the standalone Badge control and PageHeader.

## Unmapped Fluent props

- `Avatar active/activeAppearance, shape, badge slot overrides beyond status`: Not needed for a static summary card; active/activeAppearance model a selection ring for interactive avatar pickers, out of scope here.
- `Avatar idForColor`: Avatar color is hashed from Name by Fluent when Color=colorful; no stable-id override exposed.
- `PresenceBadge outOfOffice modifier`: The 'out-of-office' status value already covers the common case; the separate outOfOffice boolean modifier on other statuses is not exposed.

---
Generated from `specs/ProfileCard.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
