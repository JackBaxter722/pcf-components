# DataGrid

Wraps Fluent UI v9 DataGrid, dataset-driven per the DetailsList pattern: Records + Columns datasets, typed columns (text, link, badge, actions), a shared RowActions dataset (inline hover actions and a More-horizontal menu), selection and client-side sort.

![DataGrid screenshot](../../../docs/screenshots/DataGrid.png)

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: components-datagrid-datagrid--default — see `parity/DataGrid.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: SetFocus, ClearSelection, SetSelection:<keys comma-separated>, Sort:<column>. |
| AriaLabel | SingleLine.Text | input | no | Accessible name for the grid. Required for screen readers when no visible heading precedes the grid on the canvas page. |
| Size | Enum | input | no | Row density. |
| SelectionMode | Enum | input | no | Row selection mode. |
| SubtleSelection | TwoOptions | input | no | Selection checkboxes only appear on hover/focus. |
| SelectionAppearance | Enum | input | no | Background color of a selected row. |
| ResizableColumnsAutoFit | TwoOptions | input | no | When a column is resizable: squeeze other columns to fit the container (Fluent's default) vs. let the grid overflow and allow the last column to be resized too (resizableColumnsOptions.autoFitColumns). |
| InlineRowActions | TwoOptions | input | no | Show the RowActions as hover-revealed buttons in the first column (TableCellActions). |
| CompositeFocusMode | TwoOptions | input | no | Switches keyboard navigation from Tab-per-cell to Fluent's composite mode (CompositeNavigation story): arrow keys move between cells within a focused row, Tab moves between rows. |
| RowContextMenu | TwoOptions | input | no | Right-click (or Shift+F10/the keyboard menu key on a focused row) opens the RowActions as a context menu. Independent of InlineRowActions and the actions column; needs a non-empty RowActions dataset. |
| ClientSideSort | TwoOptions | input | no | Sort rows locally when a sortable column header is clicked; turn off when Power Fx sorts the source. |
| SelectedKeys | SingleLine.Text | output | no | Comma-separated keys of the selected rows. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event (Sort, Select, LinkClick, RowAction). |
| EventColumn | SingleLine.Text | output | no | Column key involved in the most recent event. |
| EventRowKey | SingleLine.Text | output | no | Row key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event (link URL, action key). |
| ColumnWidths | Multiple | output | no | JSON object of current column widths in px, keyed by column id, for columns the user has resized. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when a row is activated (clicked). |
| OnChange | common-event | Raised when the selection changes; SelectedKeys holds the result. |
| OnSort | event | Raised when a column sort is applied. |
| OnCellAction | event | Raised for a link click (EventName=LinkClick) or a row action (EventName=RowAction, EventValue=action key). |
| OnColumnResize | event | Raised after a user resizes a column; EventColumn=column id, ColumnWidths holds every known width. |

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
- `ColMediaField` (SingleLine.Text)
- `ColMediaType` (SingleLine.Text)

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

Added per the Table docs request, but the Storybook (storybooks.fluentui.dev) is DNS-blocked here, so slots/props were taken from the installed react-table 9.20.0 .d.ts instead: TableProps {size, noNativeElements, sortable}, DataGridProps {selectionMode, selectedItems, onSelectionChange, resizableColumns, columnSizingOptions, subtleSelection, selectionAppearance, focusMode}, TableCellLayout {media, main, description, content, appearance, truncate}, TableCellActions {visible}, TableSelectionCell {type, checked, subtle}. Cell types: text -> TableCellLayout (truncate, optional description from ColSecondaryField, optional media from ColMediaField/ColMediaType); link -> Link; badge -> Badge (color from a record field or ColBadgeColor, appearance from ColBadgeAppearance); actions -> Menu trigger with MoreHorizontal icon over the RowActions dataset. Row actions are also available inline (InlineRowActions -> TableCellActions in the first column, revealed on hover/focus). Media (re-verified against the installed react-table lib, not just its .d.ts): TableCellLayout wraps its media slot in an AvatarContextProvider sized from the table's own density (medium=32px/small=24px/extra-small=20px per useTableCellLayout_unstable's tableAvatarSizeMap), so a ColMediaType=image cell renders <Avatar image={{src: ColMediaField value}} name={cell value}/> with no explicit size needed; ColMediaType=icon renders the curated icon registry (core/icons.ts) instead, same as RowActions/ItemIconName elsewhere in this repo. Status stays partial: virtualization is an intentional decision, not a gap (see its unmappedProps entry); custom cell/header renderers and per-row actions (actions are shared by all rows) remain not expressible. Fluent 2 guidance not consulted (unreachable); see docs/adr/0007. Follow-up pass against the real Table/DataGrid stories (storybooks.fluentui.dev is a client-rendered SPA that plain fetches can't read, same limitation noted above; the underlying .stories.tsx source files on github.com/microsoft/fluentui are plain static text and were read directly instead, the same fallback used for CommentThread's react-chat source). Three real, documented features were missing and have been added: (1) ResizableColumns.stories.tsx's own description says mouse-only column resizing has no keyboard path of its own, so each header cell is now wrapped in <Menu openOnContext> with a 'Keyboard Column Resizing' MenuItem that calls the header render-prop's second argument (dataGridContextValue, confirmed via react-table's own CellRenderFunction type) .columnSizing_unstable.enableKeyboardMode(columnId), exactly the story's own pattern, only when resizableColumns is actually on. (2) FocusableElementsInCells.stories.tsx: DataGridCell/DataGridHeaderCell take a real focusMode prop ('group' | 'none' | 'cell', confirmed in useDataGridCell.js: 'none' drops the cell's own tab stop for a single focusable child, default 'cell' is unaffected, 'group' adds a focus-trapping tabster attribute for multiple focusable children) - wired per column: 'none' for the actions-menu-trigger and link cell types (exactly one focusable element each), 'group' for the first text column's cells when InlineRowActions puts a variable number of action buttons there, left at the Fluent default elsewhere (plain text/badge cells have nothing focusable to begin with). (3) Memoization.stories.tsx's own description: avoid re-rendering cells that didn't actually change; this control's column/action arrays are read fresh (new array instances) on every PCF updateView call even when their content is unchanged, so column definitions and per-cell render closures are now built inside a React.useMemo keyed on a content signature (JSON.stringify of columns/actions, not the array references) rather than every control update; the event-callback props (onCellAction etc, which ARE new identities every update) are read through a 'latest props' ref inside the memoized closures instead of being captured directly, so a callback-identity change alone never forces the memo to recompute. Two more of the five stories investigated turned out to already be correct with no code change: SelectionWithCellActions.stories.tsx's own fix (TableCellActions wrapped with onClick/onKeyDown calling preventDefault, checked via e.defaultPrevented on the row) only applies to a hand-rolled Table+useTableSelection row; this control uses DataGrid's own selectionMode, whose real row-selection toggle (confirmed in useDataGridRow.js: onClick unconditionally calls toggleRow when the row is selectable, with no isInteractiveHTMLElement guard, unlike its onKeyDown's Space handling which does have that guard) is already correctly short-circuited by this control's existing ev.stopPropagation() on every action/link button's own onClick - functionally equivalent to the story's preventDefault dance, just via event bubbling instead of a defaultPrevented check; added a regression test confirming clicking an inline action does not also raise OnSelect. CustomRowId.stories.tsx's one point (getRowId so row identity isn't the array index) was already satisfied: getRowId={(row) => row.key}, where row.key is the dataset's own per-record id, not an index. Added a row-level context menu (RowContextMenu property, off by default): right-clicking a row (or Shift+F10/the keyboard menu key on a focused row) opens the same RowActions as a <Menu openOnContext><MenuTrigger disableButtonEnhancement>{row}</MenuTrigger>..., the same wrapper pattern already used for ContextMenuList and for this control's own keyboard-resize header menu; openOnContext only merges onContextMenu/onMouseEnter/onMouseLeave/onMouseMove/onMouseOver onto the wrapped row (confirmed in react-menu's useMenuTrigger.js, re-checked here), so the row's own onClick/onKeyDown selection-toggle handling is untouched - verified with a regression test that right-clicking a row in multiselect mode does not also raise OnChange. Independent of InlineRowActions and the actions column; a no-op with an empty RowActions dataset. Added CompositeFocusMode (off by default): passes focusMode="composite" straight through to the top-level DataGrid, exactly CompositeNavigation.stories.tsx's own usage - no other wiring is needed, since react-table's useDataGrid_unstable/useDataGridRow_unstable already switch the grid's own tabster attribute and add a per-row tabster attribute (compositeRowTabsterAttribute) whenever focusMode is 'composite', turning Tab-per-cell navigation into Tab-per-row with arrow-key movement between cells inside the focused row. Verified with a DOM-level regression test for the row's data-tabster attribute (present only when the property is on). Compared every remaining DataGrid story (including the ones already satisfied by earlier passes: Default/SizeSmall/SizeExtraSmall -> Size, SingleSelect(Controlled)/MultipleSelect(Controlled) -> SelectionMode plus this control's own controlled selection state, Sort/SortControlled -> ClientSideSort plus its own controlled sortState, Virtualization -> intentionally excluded per its unmappedProps entry) and found two more real, unexposed props: SelectionAppearance ('brand' | 'neutral', a real DataGrid prop from its own story, controlling the selected-row highlight color - exposed as a new enum property, default 'brand' which matches Fluent's own default; verified with a DOM test that a selected row's className differs between the two values, since the appearance is applied as a Griffel atomic class with no stable literal name) and resizableColumnsOptions.autoFitColumns (ResizableColumnsDisableAutoFit.stories.tsx: Fluent's default squeezes other columns and caps the grid at the container width; turning autoFitColumns off lets the grid overflow instead and enables the resize handle on the last column - exposed as ResizableColumnsAutoFit, default true/on to match Fluent's own default). DataGridDescription.md and DataGridBestPractices.md were also read for conventions: single-selection radio position/size (already implemented, see the aria-posinset/aria-setsize note above), aria-label/aria-labelledby and min-width styling are canvas-maker concerns this control already supports (AriaLabel) or leaves to the maker (style/min-width), not gaps in the control's own code. Added onColumnResize/containerWidthOffset coverage: user-resized widths are now tracked (previously read during the real-API verification pass but never wired) and reported as ColumnWidths (JSON, columnId->px) via the new OnColumnResize event, so a maker can persist column widths across sessions; containerWidthOffset itself is left unmapped (see unmappedProps) since this control already reserves its own selection-cell width internally.

## Unmapped Fluent props

- `DataGridBody itemSize/height (virtualization)`: DECISION (not deferred): investigated @fluentui-contrib/react-data-grid-react-window, the extension package Fluent's own docs point to for this. Rejected: its 1.4.x line requires @fluentui/react-components>=9.70.0, above both our documented platform ceiling (9.4.0-9.46.2) and the actual runtime (9.68.0); even pinning to the last-compatible 1.3.0 would need a new bundled react-window dependency on top of this control's platform Fluent delivery, a required fixed per-row height and a required fixed pixel viewport height (react-window's FixedSizeList needs both up front; this control has no SizeTracker-based height input today), and would break any row whose content can wrap to two lines (ColSecondaryField, long text/badge/link values) since virtualized rows can't grow. Use the Records dataset's own page size for large record sets instead.
- `custom cell/header render functions`: Arbitrary render props are not expressible in PCF; use the typed cell types.
- `per-row actions`: RowActions is a single dataset applied to all rows; row-specific actions need a Power Fx filter.
- `noNativeElements / as`: Polymorphism is not expressible in PCF.
- `focusMode`: Left at the Fluent default.
- `containerWidthOffset`: Only matters for the headless DataGridRow base hook, where a caller-rendered selection cell needs its width subtracted manually; this control uses the styled DataGrid, which already reserves that width internally.

---
Generated from `specs/DataGrid.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
