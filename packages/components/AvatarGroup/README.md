# AvatarGroup

Wraps Fluent UI v9 AvatarGroup/AvatarGroupItem/AvatarGroupPopover over a People dataset (e.g. inspectors on a job); overflow people open the AvatarGroupPopover.

![AvatarGroup screenshot](../../../docs/screenshots/AvatarGroup.png)

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: components-avatargroup--default, components-avatargroup--layout, components-avatargroup--size-spread, components-avatargroup--size-stack, components-avatargroup--size-pie, components-avatargroup--indicator, components-avatargroup--tooltip — see `parity/AvatarGroup.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Layout | Enum | input | no | How the avatars are arranged. |
| Size | Whole.None | input | no | Avatar size in px: 16, 20, 24, 28, 32, 36, 40, 48, 56, 64, 72, 96, 120 or 128. |
| MaxInlineItems | Whole.None | input | no | Maximum avatars shown inline (including the overflow button when needed); the rest go to the popover. Ignored for pie. |
| OverflowIndicator | Enum | input | no | Overflow button content: the number of hidden people or a '…' icon (auto = count, icon below size 24). |
| Color | Enum | input | no | Default avatar color when a row has no valid ItemColor. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when a person is clicked (or activated with Enter/Space); EventKey = ItemKey, EventValue = name. |

## Datasets

### People

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemSecondaryText` (SingleLine.Text)
- `ItemImageUrl` (SingleLine.Text)
- `ItemColor` (SingleLine.Text)

## Parity

Status: verified · Bundle tier: none

Verified against installed react-avatar .d.ts/lib. AvatarGroupProps {layout: spread|stack|pie (default spread), size: AvatarSize (default 32)}; AvatarSize = 16|20|24|28|32|36|40|48|56|64|72|96|120|128 (Size is a Whole property validated against that list, invalid => 32). partitionAvatarGroupItems({items, layout, maxInlineItems}) is used as-is: default maxInlineItems 5, one inline slot is given to the overflow button when items exceed it, and pie layout always shows the first 3 inline and puts ALL items in the popover (partitionAvatarGroupItems.js). AvatarGroupPopover takes indicator 'count'|'icon' (default count; 'icon' forced by the package when size < 24) — the task's 'overflowIndicator (pie/number)' does not exist in 9.46.2; OverflowIndicator is mapped as auto|count|icon (auto = package default). Avatar color is 'neutral'|'brand'|'colorful'|one of 30 AvatarNamedColor values; ItemColor and the Color default are validated against exactly that list (a compile-time exhaustive Record in index.ts) and unknown values fall back to Color (default colorful). ItemImageUrl is read directly from the record (not in core/dataset.ts). ItemSecondaryText (e.g. role) is appended to the overflow label and the native title tooltip of inline avatars. CLICKS: AvatarGroupItem is NOT interactive in the package (root is a plain div for inline items and an li for overflow items; no onClick/role in useAvatarGroupItem.js). The control attaches onClick, Enter/Space keydown and tabIndex=0 to each item's root slot, so people are mouse- and keyboard-activatable and raise the common OnSelect (EventKey = key, EventValue = name), but they have no ARIA button role (adding role=button to an li would break the popover's role=list semantics) — a known accessibility limitation. Checked against Fluent's real AvatarGroupBestPractices.md/Description.md (fetched from the microsoft/fluentui repo): AvatarGroup is documented purely as "a graphical representation of multiple people" with no official per-item click/interaction pattern at all, so there is no Fluent guidance that resolves the role=button-on-li trade-off one way or the other; the limitation above remains the control's own deliberate, documented choice.

## Unmapped Fluent props

- `AvatarGroupItem avatar slot (icon, initials, active/activeAppearance, badge, shape)`: Only name/image/color are mapped; initials are derived by Fluent from the name.
- `AvatarGroupItem overflowLabel custom children`: Free-form children are not expressible; label is 'Name, role'.
- `AvatarGroupPopover triggerButton/tooltip/popoverSurface/content slots`: Slot overrides (custom tooltip text, trigger) are not expressible in PCF.
- `AvatarGroupPopover count`: Computed automatically from the overflow items.
- `shape (circular|square)`: AvatarGroupProps has no shape prop and AvatarGroupItemProps omits size and shape (d.ts); not configurable.
- `idForColor`: Avatar color is hashed from the name by Fluent; no stable-id override exposed.
- `Item-level ItemIconName`: Not needed (brief); would require the icons size tier.

---
Generated from `specs/AvatarGroup.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
