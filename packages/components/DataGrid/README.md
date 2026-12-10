# DataGrid

Wraps Fluent UI v9 DataGrid, dataset-driven per the DetailsList pattern (brief section 5/6).

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: components-datagrid-datagrid--default — see `parity/DataGrid.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel (ADR-0005): SetFocus, ClearSelection, SetSelection:<keys>. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventColumn | SingleLine.Text | output | no | Column key involved in the most recent event. |
| EventRowKey | SingleLine.Text | output | no | Row key involved in the most recent event. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSort | event | Raised when a column sort is applied. |

## Datasets

### Records



### Columns

- `ColDisplayName` (SingleLine.Text)
- `ColWidth` (Whole.None)
- `ColCellType` (SingleLine.Text)
- `ColSortable` (TwoOptions)
- `ColResizable` (TwoOptions)

## Parity

Status: unverified · Bundle tier: none

_no notes recorded_

## Unmapped Fluent props

- `selectionMode render props`: Deferred: full selection-mode parity needs the InputEvent command list finalized in Phase 1 review.

---
Generated from `specs/DataGrid.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
