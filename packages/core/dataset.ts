/**
 * Dataset-mapping helpers (brief section 3.3), extracted from DataGrid's first-cut `index.ts`
 * (ADR-0006 spike) so every future dataset-template control gets the same, already-verified
 * row/column-materialization logic instead of re-implementing it.
 */

export type PcfDataSet = ComponentFramework.PropertyTypes.DataSet;

/** Plain row shape: a stable `key` (the dataset record id) plus one string field per column. */
export interface MaterializedRow {
  key: string;
  [columnId: string]: string;
}

/**
 * Reads a dataset's `sortedRecordIds` into a plain array of `{ key, ...columns }` rows, using
 * `getFormattedValue` (host-locale-aware) for each requested column id. Returns `[]` while the
 * dataset is still `loading` — callers must not treat that as "no rows."
 */
export function materializeRows(dataset: PcfDataSet, columnIds: readonly string[]): MaterializedRow[] {
  if (dataset.loading) {
    return [];
  }
  return dataset.sortedRecordIds.map((recordId) => {
    const record = dataset.records[recordId];
    const row: MaterializedRow = { key: recordId };
    for (const columnId of columnIds) {
      row[columnId] = record.getFormattedValue(columnId);
    }
    return row;
  });
}

/** One column definition read off a `property-set`-style metadata dataset (DataGrid's `Columns`). */
export interface MaterializedColumn {
  id: string;
  displayName: string;
  sortable: boolean;
  resizable: boolean;
  width: number | undefined;
}

/**
 * Reads a metadata dataset (one record per column, with `property-set` fields like
 * `ColDisplayName`/`ColSortable`) into plain column descriptors, in dataset order. Property-set
 * field names are passed in so this stays reusable across specs that name them differently.
 */
export function materializeColumns(
  dataset: PcfDataSet,
  fields: { displayName: string; sortable?: string; resizable?: string; width?: string },
): MaterializedColumn[] {
  if (dataset.loading) {
    return [];
  }
  return dataset.sortedRecordIds.map((columnId) => {
    const record = dataset.records[columnId];
    return {
      id: columnId,
      displayName: record.getFormattedValue(fields.displayName) || columnId,
      sortable: fields.sortable ? record.getValue(fields.sortable) === true : false,
      resizable: fields.resizable ? record.getValue(fields.resizable) === true : false,
      width: fields.width ? (record.getValue(fields.width) as number | undefined) : undefined,
    };
  });
}
