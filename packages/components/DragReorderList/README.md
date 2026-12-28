# DragReorderList

A dataset list whose rows can be reordered by dragging a grip handle with the mouse, or by pressing Alt+Up/Alt+Down on a focused row.

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/DragReorderList.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| OrderedKeys | SingleLine.Text | output | no | The current display order as a comma-separated list of ItemKey values. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnReorder | event | Raised after a row is moved, by drag or by keyboard; see OrderedKeys. |

## Datasets

### Items

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemSecondaryText` (SingleLine.Text)
- `ItemIconName` (SingleLine.Text)
- `ItemDisabled` (TwoOptions)

## Parity

Status: verified · Bundle tier: icons

There is no Fluent v9 or @fluentui-contrib drag-and-drop primitive (checked the installed packages and the npm registry) - this control's reordering is fully hand-rolled mouse-event tracking (mousedown on the grip, mousemove/mouseup on document) plus a keyboard fallback (Alt+ArrowUp/Alt+ArrowDown on a focused row moves it one slot immediately, with no mouse involved), modeled on the same approach as a native OS list-reorder control. The only real Fluent piece is the grip glyph itself: ReOrderDotsVertical20Regular, confirmed present in the installed @fluentui/react-icons package and added to the shared packages/core/icons.ts registry as 'ReorderHandle' (a full-repo npm test run after that addition confirmed no regression in any other icon-using control, same check as KeyValueList's Copy-icon addition). Items reuses the exact ItemKey/ItemText/ItemIconName/ItemDisabled/ItemSecondaryText property-set and packages/core/dataset.ts's own readDatasetItems helper, the same convention already verified for Nav/Menu/Tree/Toolbar/ContextMenuList's own Items dataset. A disabled row (ItemDisabled) cannot be dragged or moved by keyboard, matching the disabled-row convention used throughout (ProfileCard, ContextMenuList).

## Unmapped Fluent props

- `Writing the new order back to the dataset's own records`: PCF datasets have no generic 'persist this sort order' API; OrderedKeys is left for the maker to consume with Patch/ForAll, the same output-only approach PageHeader's ActionKey and ContextMenuList's ActionKey/ActionItemKey already take for 'tell the maker what happened, let them act on it'.
- `Touch drag`: Mouse-event tracking only, per this round's brief (mouse events and keyboard keys); touch/pointer support was left out of this first version.

---
Generated from `specs/DragReorderList.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
