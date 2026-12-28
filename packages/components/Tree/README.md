# Tree

Wraps Fluent UI v9 FlatTree/FlatTreeItem/TreeItemLayout (driven by useHeadlessFlatTree_unstable) as a hierarchy built from a flat dataset with ItemParentKey, with expand/collapse and single selection.

![Tree screenshot](../../../docs/screenshots/Tree.png)

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: components-tree--default, components-tree--flat-tree, components-tree--use-headless-flat-tree, components-tree--open-items-controlled, components-tree--size, components-tree--appearance, components-tree--icon-before-and-after — see `parity/Tree.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative commands: ExpandAll, CollapseAll, Expand:<key>, Collapse:<key>, Select:<key>. |
| Label | SingleLine.Text | input | no | Accessible name for the tree, read by screen readers (e.g. 'Document folders'); the tree has no visible label of its own. |
| SelectedKey | SingleLine.Text | bound | no | Key of the selected item; set from Power Fx or updated when the user selects an item. |
| DefaultExpandAll | TwoOptions | input | no | Expand every branch when the control first loads. |
| Size | Enum | input | no | Item size. |
| Appearance | Enum | input | no | Item appearance. |
| SelectionType | Enum | input | no | Adds Fluent's own checkbox/radio selection (independent of SelectedKey, which tracks the current/highlighted item). |
| ExpandedKeys | SingleLine.Text | output | no | Comma-joined keys of the expanded items. |
| CheckedKeys | SingleLine.Text | output | no | Comma-joined keys of the fully-checked items when SelectionType is single or multiselect (a parent with only some children checked is not included). |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event (Select, Expand, Collapse). |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when the user selects an item; SelectedKey/EventKey hold its key. |
| OnOpenChange | event | Raised when the user expands or collapses an item; EventName is Expand or Collapse and EventKey the item. |
| OnCheckedChange | event | Raised when the user checks or unchecks an item under SelectionType single/multiselect; CheckedKeys holds the result and EventKey the item that changed. |

## Datasets

### Items

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemParentKey` (SingleLine.Text)
- `ItemDisabled` (TwoOptions)
- `ItemIconName` (SingleLine.Text)

## InputEvent commands

- `ExpandAll`: Expands every branch.
- `CollapseAll`: Collapses every branch.
- `Expand`: Expand:<key> expands one item.
- `Collapse`: Collapse:<key> collapses one item.
- `Select`: Select:<key> selects an item (sets SelectedKey; raises no event).

## Parity

Status: verified · Bundle tier: icons

TREE vs FLATTREE DECISION (from the 9.46.2 react-tree 9.17.2 d.ts): Tree/TreeItem need a nested JSX structure (a TreeItem contains a Tree of children), which can only be produced from a flat ItemParentKey dataset by recursion. FlatTree/FlatTreeItem take a flat list where every item carries value, aria-level, aria-setsize and aria-posinset, and useHeadlessFlatTree_unstable(items[{value,parentValue,itemType?}], {openItems,onOpenChange,defaultOpenItems,selectionMode,checkedItems,onCheckedChange}) computes level/position/visibility from parentValue and returns getTreeProps() plus items() (each with getTreeItemProps(), level, index, position, childrenValues). That matches a flat dataset with ItemParentKey directly, so FlatTree + useHeadlessFlatTree_unstable was chosen. The d.ts documents FlatTree as an 'unofficial spec' and the hook carries the _unstable suffix: its API may change in a later Fluent release; the control pins the platform version (9.46.2) so this is a maintenance risk, not a runtime one. Verified usable through React.createElement (the hook runs inside a function component, tested in jest). ORDER: items are re-ordered depth-first with core buildItemTree (orphans with an unknown ItemParentKey and cycle members become roots), as FlatTree expects parents before their children. OPEN STATE: controlled through openItems/onOpenChange (TreeOpenChangeData {open, openItems, value, type}); held in the control instance so ExpandedKeys and the InputEvent commands work. SELECTION: Fluent selectionMode is checkbox/radio selection, not 'current item'; the control instead tracks one SelectedKey, highlights it with colorSubtleBackgroundSelected + aria-current and raises OnSelect when an enabled item is clicked. appearance (subtle|subtle-alpha|transparent), size (small|medium) are mapped. Follow-up pass against the real Tree stories (storybooks.fluentui.dev's SPA still isn't readable directly; the .stories.tsx source on github.com/microsoft/fluentui was read instead, same fallback as DataGrid). TreeSelection.stories.tsx shows Fluent's own real selectionMode/checkedItems/onCheckedChange checkbox (multiselect) or radio (single) selection is a genuine, independently-controllable feature, not a substitute for the control's own SelectedKey (which tracks the current/highlighted item, Fluent's own distinction per that story: 'you are responsible for controlling the selection state'). Previously treated as entirely unmapped; now exposed as SelectionType (none default, single, multiselect) with a checked Store mirroring the open Store's pattern, and a CheckedKeys output - getTreeProps() already returns checkedItems/onCheckedChange merged in when selectionMode is set, and FlatTree/FlatTreeItem render the checkbox/radio indicator automatically once that reaches <FlatTree>, so no other rendering change was needed. Only entries whose TreeSelectionValue is exactly `true` go into CheckedKeys; a 'mixed' parent (some but not all children checked) is excluded, matching the checkbox's own tri-state semantics.

## Unmapped Fluent props

- `navigationMode (tree|treegrid)`: Tree navigation only; treegrid needs actions/aside cells that are not expressible.
- `TreeItemLayout actions / aside / expandIcon / iconAfter`: Arbitrary slots and children are not expressible in PCF.
- `ItemIconName`: Only names in the curated icon registry (core/icons.ts, ADR-0003) render as iconBefore; unknown names render no icon.
- `Tree/TreeItem (nested form)`: FlatTree was chosen instead; see parityNotes.
- `ItemDisabled`: TreeItem has no disabled prop in react-tree 9.17.2: a disabled item is dimmed, gets aria-disabled and cannot be selected, but can still be expanded and focused.
- `itemType (leaf|branch) per item`: Derived: an item with children is a branch, otherwise a leaf.

---
Generated from `specs/Tree.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
