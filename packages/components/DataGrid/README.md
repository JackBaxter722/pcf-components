# DataGrid

Wraps Fluent UI v9 DataGrid, dataset-driven per the DetailsList pattern (brief section 5/6).

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: components-datagrid-datagrid--default — see `parity/DataGrid.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel (ADR-0005): ClearSelection. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event (Sort or Select). |
| EventColumn | SingleLine.Text | output | no | Column key involved in the most recent event. |
| EventRowKey | SingleLine.Text | output | no | Row key involved in the most recent event (last-clicked row for a Select event). |
| SelectedRowKeys | SingleLine.Text | output | no | Comma-separated row keys currently selected. Closes the 'selectionMode render props' gap flagged at the end of Phase 0 — resolved in Phase 1 using the real DataGridProps.selectionMode/selectedItems fields verified in the installed @fluentui/react-table types. |
| SelectionMode | Enum | input | no | Verified against the real DataGridProps type: selectionMode is 'single' | 'multiselect' (no 'none' value on the real prop — PCF's enum needs one, so 'none' here means the prop is simply omitted from the real DataGrid call). |
| ResizableColumns | TwoOptions | input | no | Real DataGridProps.resizableColumns field. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSort | event | Raised when a column sort is applied. |
| OnSelect | common-event | Raised when the row selection changes (reserved PCF common-event name, verified in ADR-0005/ADR-0006). |

## Datasets

### Records



### Columns

- `ColDisplayName` (SingleLine.Text)
- `ColWidth` (Whole.None)
- `ColCellType` (SingleLine.Text)
- `ColSortable` (TwoOptions)
- `ColResizable` (TwoOptions)

## Unmapped Fluent props

- `onColumnResize/columnSizingOptions/containerWidthOffset/resizableColumnsOptions`: Fine-grained column-sizing tuning beyond the on/off ResizableColumns switch; deferred — not needed for first-cut parity.
- `focusMode/subtleSelection/selectionAppearance`: Visual/focus-behavior tuning knobs, not data-shape or event-contract properties; deferred to a future visual-parity pass.

---
Generated from `specs/DataGrid.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
