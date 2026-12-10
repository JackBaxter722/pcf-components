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
import { materializeRows, materializeColumns, InputEventParser, MaterializedRow } from "@fluentpcf/core";

export class DataGrid implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private eventName = "";
    private eventColumn = "";
    private eventRowKey = "";
    private selectedRowKeys = new Set<string>();
    private readonly inputEventParser = new InputEventParser([
        {
            prefix: "ClearSelection",
            handle: () => {
                this.selectedRowKeys = new Set();
                this.notifyOutputChanged();
            },
        },
    ]);

    constructor() {
        // Empty
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
    }

    private getSelectionMode(): "single" | "multiselect" | undefined {
        const mode = this.context.parameters.SelectionMode.raw;
        return mode === "single" || mode === "multiselect" ? mode : undefined;
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        this.inputEventParser.process(context.parameters.InputEvent.raw);

        const columns = materializeColumns(context.parameters.Columns, {
            displayName: "ColDisplayName",
            sortable: "ColSortable",
            resizable: "ColResizable",
            width: "ColWidth",
        });
        const columnOrder = columns.map((c) => c.id);
        const rows = materializeRows(context.parameters.Records, columnOrder);

        const defs: TableColumnDefinition<MaterializedRow>[] = columns.map((column) =>
            createTableColumn<MaterializedRow>({
                columnId: column.id,
                renderHeaderCell: () => column.displayName,
                renderCell: (row) => row[column.id] ?? "",
            }),
        );

        const selectionMode = this.getSelectionMode();

        return React.createElement<DataGridProps>(
            FluentDataGrid,
            {
                items: rows,
                columns: defs,
                getRowId: (row: MaterializedRow) => row.key,
                sortable: true,
                resizableColumns: context.parameters.ResizableColumns.raw === true,
                selectionMode,
                selectedItems: selectionMode ? this.selectedRowKeys : undefined,
                onSelectionChange: (_ev, data) => {
                    const selected = Array.from(data.selectedItems, String);
                    this.selectedRowKeys = new Set(selected);
                    this.eventName = "Select";
                    this.eventRowKey = selected.length > 0 ? selected[selected.length - 1] : "";
                    this.eventColumn = "";
                    this.notifyOutputChanged();
                    this.context.events.OnSelect();
                },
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
            React.createElement(DataGridBody, null, ({ item, rowId }: { item: MaterializedRow; rowId: string }) =>
                // `key` forces the props-object createElement overload, which requires `children`
                // inside the same object (TS2769 otherwise); there is no non-JSX way to pass both
                // `key` and a render-prop child.
                /* eslint-disable react/no-children-prop */
                React.createElement(DataGridRow, {
                    key: rowId,
                    children: ({ renderCell }: { renderCell: (row: MaterializedRow) => React.ReactNode }) =>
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
            SelectedRowKeys: Array.from(this.selectedRowKeys).join(","),
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
