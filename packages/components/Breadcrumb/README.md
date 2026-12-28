# Breadcrumb

Wraps Fluent UI v9 Breadcrumb/BreadcrumbItem/BreadcrumbButton/BreadcrumbDivider as a dataset of path segments (e.g. Plant > Area > Line > Asset).

![Breadcrumb screenshot](../../../docs/screenshots/Breadcrumb.png)

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: components-breadcrumb--default, components-breadcrumb--breadcrumb-size, components-breadcrumb--breadcrumb-with-overflow — see `parity/Breadcrumb.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: SetFocus. |
| Size | Enum | input | no | Breadcrumb size. |
| FocusMode | Enum | input | no | Keyboard focus mode between items. |
| MaxDisplayedItems | Whole.None | input | no | Maximum segments shown before the middle collapses into an overflow menu. 0 = show all. |
| OverflowIndex | Whole.None | input | no | How many leading segments always stay visible before the overflow menu, when the trail is too long to fit. Empty = Fluent's own default of 1 (the first segment). |
| SelectedKey | SingleLine.Text | output | no | Key of the most recently activated segment. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when a (non-current, enabled) segment is activated; SelectedKey/EventKey hold its key. |

## Datasets

### Items

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemDisabled` (TwoOptions)
- `ItemHref` (SingleLine.Text)

## InputEvent commands

- `SetFocus`: Moves focus to the first segment.

## Parity

Status: verified · Bundle tier: none

Verified against installed react-breadcrumb .d.ts: BreadcrumbProps {size, focusMode}, BreadcrumbButtonProps {current, disabled, disabledFocusable}, partitionBreadcrumbItems {items, maxDisplayedItems, overflowIndex}. Dividers are emitted by the control between items (BreadcrumbDivider takes no props). The last segment is marked current. Overflow (MaxDisplayedItems) collapses middle segments into a Menu with a text '…' trigger instead of the story's MoreHorizontal icon, to stay in the zero-bundled-dependency size tier (ADR-0003). OverflowIndex maps directly to partitionBreadcrumbItems's own overflowIndex (how many leading segments stay outside the collapse; Fluent default 1) - previously read but not wired through. Fluent 2 guidance site was unreachable (DNS-blocked) — divergence vs. guidance not assessed; see docs/adr/0007.

## Unmapped Fluent props

- `BreadcrumbButton icon slot`: ItemIconName omitted: importing any icon costs ~457 KiB (ADR-0003); not needed for path segments.
- `BreadcrumbButton as=a (href navigation)`: ItemHref is exposed to Power Fx via EventValue on select instead; the control never navigates the host page itself.
- `BreadcrumbItem/BreadcrumbDivider slot overrides`: Arbitrary slot/render props are not expressible in PCF.
- `truncateBreadcrumbLongName/Tooltip`: Utility helpers; long names are CSS-truncated by Fluent.

---
Generated from `specs/Breadcrumb.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
