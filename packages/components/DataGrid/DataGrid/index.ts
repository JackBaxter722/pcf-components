import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import {
    DataGrid as FluentDataGrid,
    DataGridProps,
    DataGridHeader,
    DataGridHeaderCell,
    DataGridBody,
    DataGridRow,
    DataGridCell,
    TableColumnDefinition,
    createTableColumn,
} from "@fluentui/react-components";

interface Row {
    key: string;
    [column: string]: string;
}

export class DataGrid implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private lastInputEvent: string | undefined;
    private eventName: string;
    private eventColumn: string;
    private eventRowKey: string;

    constructor() {
        this.eventName = "";
        this.eventColumn = "";
        this.eventRowKey = "";
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
    }

    private buildColumns(): { defs: TableColumnDefinition<Row>[]; order: string[] } {
        const columnsDataset = this.context.parameters.Columns;
        const order: string[] = [];
        const defs: TableColumnDefinition<Row>[] = [];

        if (!columnsDataset.loading) {
            for (const columnId of columnsDataset.sortedRecordIds) {
                const record = columnsDataset.records[columnId];
                const displayName = record.getFormattedValue("ColDisplayName") || columnId;
                order.push(columnId);
                defs.push(
                    createTableColumn<Row>({
                        columnId,
                        renderHeaderCell: () => displayName,
                        renderCell: (row) => row[columnId] ?? "",
                    }),
                );
            }
        }

        return { defs, order };
    }

    private buildRows(columnOrder: string[]): Row[] {
        const recordsDataset = this.context.parameters.Records;
        const rows: Row[] = [];

        if (!recordsDataset.loading) {
            for (const recordId of recordsDataset.sortedRecordIds) {
                const record = recordsDataset.records[recordId];
                const row: Row = { key: recordId };
                for (const columnId of columnOrder) {
                    row[columnId] = record.getFormattedValue(columnId);
                }
                rows.push(row);
            }
        }

        return rows;
    }

    private handleInputEvent(context: ComponentFramework.Context<IInputs>): void {
        const inputEvent = context.parameters.InputEvent.raw;
        if (!inputEvent || inputEvent === this.lastInputEvent) {
            return;
        }
        this.lastInputEvent = inputEvent;

        const [prefix, rest] = inputEvent.split(":", 2);
        if (prefix === "Sort" && rest) {
            const [column, rowKey] = rest.split(",");
            this.eventName = "Sort";
            this.eventColumn = column ?? "";
            this.eventRowKey = rowKey ?? "";
            this.notifyOutputChanged();
            this.context.events.OnSort();
        }
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        this.handleInputEvent(context);

        const { defs, order } = this.buildColumns();
        const rows = this.buildRows(order);

        return React.createElement<DataGridProps>(
            FluentDataGrid,
            {
                items: rows,
                columns: defs,
                getRowId: (row: Row) => row.key,
                sortable: true,
                onSortChange: (_ev, state) => {
                    if (state.sortColumn !== undefined) {
                        this.eventName = "Sort";
                        this.eventColumn = String(state.sortColumn);
                        this.eventRowKey = "";
                        this.notifyOutputChanged();
                        this.context.events.OnSort();
                    }
                },
            },
            React.createElement(
                DataGridHeader,
                null,
                React.createElement(DataGridRow, null, ({ renderHeaderCell }: { renderHeaderCell: () => React.ReactNode }) =>
                    React.createElement(DataGridHeaderCell, null, renderHeaderCell()),
                ),
            ),
            React.createElement(DataGridBody, null, ({ item, rowId }: { item: Row; rowId: string }) =>
                // `key` forces the props-object createElement overload, which requires `children`
                // inside the same object (TS2769 otherwise); there is no non-JSX way to pass both
                // `key` and a render-prop child.
                /* eslint-disable react/no-children-prop */
                React.createElement(DataGridRow, {
                    key: rowId,
                    children: ({ renderCell }: { renderCell: (row: Row) => React.ReactNode }) =>
                        React.createElement(DataGridCell, null, renderCell(item)),
                }),
                /* eslint-enable react/no-children-prop */
            ),
        );
    }

    public getOutputs(): IOutputs {
        return {
            EventName: this.eventName,
            EventColumn: this.eventColumn,
            EventRowKey: this.eventRowKey,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
