# DataGrid

Wraps Fluent UI v9 DataGrid, dataset-driven per the DetailsList pattern: Records + Columns datasets, typed columns (text, link, badge, actions), a shared RowActions dataset (inline hover actions and a More-horizontal menu), selection and client-side sort.

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: components-datagrid-datagrid--default — see `parity/DataGrid.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: SetFocus, ClearSelection, SetSelection:<keys comma-separated>, Sort:<column>. |
| Size | Enum | input | no | Row density. |
| SelectionMode | Enum | input | no | Row selection mode. |
| SubtleSelection | TwoOptions | input | no | Selection checkboxes only appear on hover/focus. |
| InlineRowActions | TwoOptions | input | no | Show the RowActions as hover-revealed buttons in the first column (TableCellActions). |
| ClientSideSort | TwoOptions | input | no | Sort rows locally when a sortable column header is clicked; turn off when Power Fx sorts the source. |
| SelectedKeys | SingleLine.Text | output | no | Comma-separated keys of the selected rows. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event (Sort, Select, LinkClick, RowAction). |
| EventColumn | SingleLine.Text | output | no | Column key involved in the most recent event. |
| EventRowKey | SingleLine.Text | output | no | Row key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event (link URL, action key). |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when a row is activated (clicked). |
| OnChange | common-event | Raised when the selection changes; SelectedKeys holds the result. |
| OnSort | event | Raised when a column sort is applied. |
| OnCellAction | event | Raised for a link click (EventName=LinkClick) or a row action (EventName=RowAction, EventValue=action key). |

## Datasets

### Records



### Columns

- `ColDisplayName` (SingleLine.Text)
- `ColWidth` (Whole.None)
- `ColMinWidth` (Whole.None)
- `ColCellType` (SingleLine.Text)
- `ColSortable` (TwoOptions)
- `ColResizable` (TwoOptions)
- `ColSecondaryField` (SingleLine.Text)
- `ColHrefField` (SingleLine.Text)
- `ColBadgeColorField` (SingleLine.Text)
- `ColBadgeColor` (SingleLine.Text)
- `ColBadgeAppearance` (SingleLine.Text)

### RowActions

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemIconName` (SingleLine.Text)
- `ItemDisabled` (TwoOptions)

## InputEvent commands

- `SetFocus`: Focuses the grid.
- `ClearSelection`: Clears the selection.
- `SetSelection:<keys>`: Selects the comma-separated row keys.
- `Sort:<column>`: Sorts by the column (raises OnSort).

## Parity

Status: partial · Bundle tier: icons

Added per the Table docs request, but the Storybook (storybooks.fluentui.dev) is DNS-blocked here, so slots/props were taken from the installed react-table 9.20.0 .d.ts instead: TableProps {size, noNativeElements, sortable}, DataGridProps {selectionMode, selectedItems, onSelectionChange, resizableColumns, columnSizingOptions, subtleSelection, selectionAppearance, focusMode}, TableCellLayout {media, main, description, content, appearance, truncate}, TableCellActions {visible}, TableSelectionCell {type, checked, subtle}. Cell types: text -> TableCellLayout (truncate, optional description from ColSecondaryField); link -> Link; badge -> Badge (color from a record field or ColBadgeColor, appearance from ColBadgeAppearance); actions -> Menu trigger with MoreHorizontal icon over the RowActions dataset. Row actions are also available inline (InlineRowActions -> TableCellActions in the first column, revealed on hover/focus). Status stays partial: virtualization, custom cell/header renderers and per-row actions (actions are shared by all rows) are not expressible. Fluent 2 guidance not consulted (unreachable); see docs/adr/0007.

## Unmapped Fluent props

- `DataGridBody itemSize/height (virtualization)`: Virtualized rows need a render-prop container with a fixed height; not exposed yet.
- `custom cell/header render functions`: Arbitrary render props are not expressible in PCF; use the typed cell types.
- `per-row actions`: RowActions is a single dataset applied to all rows; row-specific actions need a Power Fx filter.
- `TableCellLayout media slot`: Needs avatar/image mapping; not yet wired.
- `noNativeElements / as`: Polymorphism is not expressible in PCF.
- `focusMode`: Left at the Fluent default.

---
Generated from `specs/DataGrid.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
