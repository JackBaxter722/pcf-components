# ContextMenuList

A list of items where right-clicking (or pressing the keyboard context-menu key/Shift+F10 on a focused row) opens a Fluent Menu of actions positioned at the cursor/row.

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/ContextMenuList.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| SelectedKey | SingleLine.Text | bound | no | Key of the selected/last-activated row. |
| ActionKey | SingleLine.Text | output | no | Key of the context-menu action last picked. |
| ActionItemKey | SingleLine.Text | output | no | Key of the row whose context menu the action was picked from. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when a row is clicked or activated with Enter/Space; see SelectedKey. |
| OnAction | event | Raised when a context-menu action is picked; see ActionKey/ActionItemKey. |

## Datasets

### Items

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemSecondaryText` (SingleLine.Text)
- `ItemIconName` (SingleLine.Text)
- `ItemDisabled` (TwoOptions)

### Actions

- `ActionKey` (SingleLine.Text)
- `ActionLabel` (SingleLine.Text)
- `ActionIconName` (SingleLine.Text)
- `ActionDisabled` (TwoOptions)

## Parity

Status: verified · Bundle tier: icons

Verified by reading @fluentui/react-menu's own useMenu.js/useMenuTrigger.js directly (not just the .d.ts). openOnContext is a real, documented Menu prop (MenuProps.openOnContext/contextTarget in react-menu's index.d.ts): when set, useMenuOpenState captures the triggering event's coordinates via usePositioningMouseTarget on a native 'contextmenu' event and positions the popover there; useMenuTrigger's contextMenuProps spreads the child's own existing props first and only adds onContextMenu/onMouseEnter/onMouseLeave/onMouseMove/onMouseOver - it does NOT touch onClick/onKeyDown/tabIndex, so this control's own row-level onClick (OnSelect) and onKeyDown (Enter/Space activation) are preserved untouched inside <MenuTrigger disableButtonEnhancement>. The keyboard path is the browser's own: focusing a row (tabIndex=0) and pressing the OS context-menu key or Shift+F10 makes the browser itself dispatch a native 'contextmenu' event at the focused element, which Menu's own listener picks up identically to a real right-click - no separate keyboard-context-menu handling was written, because none is needed. Each row gets its own independent Menu/MenuTrigger/MenuPopover/MenuList instance (Fluent's Menu has no concept of 'one popup shared across many triggers' - the per-row Items dataset entries share one fixed Actions list, but each row's popup is its own Menu). Items reuses the exact ItemKey/ItemText/ItemIconName/ItemDisabled/ItemSecondaryText property-set and the common EventKey/EventValue-less SelectedKey/OnSelect convention already verified for Nav's own Items dataset and bound SelectedKey (Nav.tsx/index.ts); Actions reuses PageHeader's own ActionKey/ActionLabel/ActionIconName/ActionDisabled dataset convention (here ActionIconName from the shared icon registry, as Toolbar's Items already does, rather than PageHeader's plain SingleLine.Text-only actions).

## Unmapped Fluent props

- `Per-row Actions customization`: Actions is one shared list for every row to keep the dataset shape simple; a dataset-of-datasets for per-row actions was left out until a real need shows up (same call as ProfileCard's Actions).
- `Menu checkmarks/radio items, submenus`: The Actions dataset models flat action items only, matching PageHeader/ProfileCard's own Actions convention; richer MenuItemCheckbox/MenuItemRadio/nested MenuList are out of scope for a first version.

---
Generated from `specs/ContextMenuList.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
