import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { readDatasetItems } from "../../../core/dataset";
import { InputEventChannel } from "../../../core/inputEvent";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { InputEvents } from "./ManifestConstants";
import { CellType, ColumnMeta, DataGridView, MediaType, Row, SortDirection, pick } from "./DataGrid";

function mediaType(raw: string | undefined): MediaType | undefined {
    return raw === "icon" || raw === "image" ? raw : undefined;
}

export class DataGrid implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private root: HTMLElement | undefined;
    private selected = new Set<string>();
    private readonly columnWidths: Record<string, number> = {};
    private sortColumn: string | undefined;
    private sortDirection: SortDirection = "ascending";
    private eventName = "";
    private eventColumn = "";
    private eventRowKey = "";
    private eventValue = "";
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private readonly channel = new InputEventChannel({
        [InputEvents.SetFocus]: () => {
            this.root?.querySelector<HTMLElement>("[role='row'], [role='gridcell']")?.focus();
        },
        [InputEvents.ClearSelection]: () => this.setSelection([]),
        [InputEvents.SetSelection]: (arg) => this.setSelection(arg.split(",").map((k) => k.trim()).filter(Boolean)),
        [InputEvents.Sort]: (arg) => {
            const column = arg.trim();
            if (!column) return;
            this.sortColumn = column;
            this.raise("OnSort", "Sort", column, "", "");
        },
    });

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
        this.size.attach(context);
    }

    private raise(
        event: "OnSort" | "OnSelect" | "OnChange" | "OnCellAction" | "OnColumnResize",
        name: string,
        column: string,
        rowKey: string,
        value: string,
    ): void {
        this.eventName = name;
        this.eventColumn = column;
        this.eventRowKey = rowKey;
        this.eventValue = value;
        this.notifyOutputChanged();
        this.context.events[event]();
    }

    private setSelection(keys: string[]): void {
        const mode = this.context.parameters.SelectionMode.raw ?? "none";
        if (mode === "none") return;
        this.selected = new Set(mode === "single" ? keys.slice(0, 1) : keys);
        this.raise("OnChange", "Select", "", "", Array.from(this.selected).join(","));
    }

    private readColumns(): ColumnMeta[] {
        const dataset = this.context.parameters.Columns;
        if (dataset.loading) return [];
        const text = (id: string, field: string): string | undefined => {
            const v = dataset.records[id].getValue(field);
            return typeof v === "string" || typeof v === "number" || typeof v === "boolean"
                ? String(v) || undefined
                : undefined;
        };
        const num = (id: string, field: string): number | undefined => {
            const v = Number(text(id, field));
            return Number.isFinite(v) && v > 0 ? v : undefined;
        };
        const flag = (id: string, field: string): boolean => {
            const v = dataset.records[id].getValue(field);
            return v === true || v === 1 || v === "true" || v === "1";
        };
        return dataset.sortedRecordIds.map((id) => ({
            id,
            name: dataset.records[id].getFormattedValue("ColDisplayName") || id,
            cellType: pick<CellType>(["text", "link", "badge", "actions"], text(id, "ColCellType"), "text"),
            sortable: flag(id, "ColSortable"),
            resizable: flag(id, "ColResizable"),
            width: num(id, "ColWidth"),
            minWidth: num(id, "ColMinWidth"),
            secondaryField: text(id, "ColSecondaryField"),
            hrefField: text(id, "ColHrefField"),
            badgeColorField: text(id, "ColBadgeColorField"),
            badgeColor: text(id, "ColBadgeColor"),
            badgeAppearance: text(id, "ColBadgeAppearance"),
            mediaField: text(id, "ColMediaField"),
            mediaType: mediaType(text(id, "ColMediaType")),
        }));
    }

    private readRows(columns: ColumnMeta[]): Row[] {
        const dataset = this.context.parameters.Records;
        if (dataset.loading) return [];
        const fields = new Set<string>();
        for (const c of columns) {
            fields.add(c.id);
            [c.secondaryField, c.hrefField, c.badgeColorField, c.mediaField].forEach((f) => f && fields.add(f));
        }
        return dataset.sortedRecordIds.map((id) => {
            const record = dataset.records[id];
            const values: Record<string, string> = {};
            fields.forEach((f) => {
                values[f] = record.getFormattedValue(f);
            });
            return { key: id, values };
        });
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        this.channel.process(context.parameters.InputEvent.raw);

        const columns = this.readColumns();
        const rows = this.readRows(columns);
        const actions = readDatasetItems(context.parameters.RowActions);

        return withSizeReporting(
            this.size,
            React.createElement(DataGridView, {
                columns,
                rows,
                actions,
                ariaLabel: context.parameters.AriaLabel.raw ?? undefined,
                disabled: context.mode.isControlDisabled,
                clientSort: context.parameters.ClientSideSort.raw ?? true,
                inlineActions: (context.parameters.InlineRowActions.raw ?? false) && actions.length > 0,
                rowContextMenu: context.parameters.RowContextMenu.raw ?? false,
                compositeFocusMode: context.parameters.CompositeFocusMode.raw ?? false,
                selectionMode: context.parameters.SelectionMode.raw ?? "none",
                selected: this.selected,
                sortColumn: this.sortColumn,
                sortDirection: this.sortDirection,
                size: context.parameters.Size.raw ?? "medium",
                subtleSelection: context.parameters.SubtleSelection.raw ?? false,
                selectionAppearance: context.parameters.SelectionAppearance.raw === "neutral" ? "neutral" : "brand",
                resizableColumnsAutoFit: context.parameters.ResizableColumnsAutoFit.raw ?? true,
                columnWidths: this.columnWidths,
                rootRef: (el) => {
                    this.root = el ?? undefined;
                },
                onSortChange: (column, direction) => {
                    this.sortColumn = column;
                    this.sortDirection = direction;
                    this.raise("OnSort", "Sort", column, "", direction);
                },
                onSelectionChange: (keys) => {
                    this.selected = new Set(keys);
                    this.raise("OnChange", "Select", "", "", Array.from(this.selected).join(","));
                },
                onRowClick: (rowKey) => this.raise("OnSelect", "Select", "", rowKey, ""),
                onCellAction: (name, column, rowKey, value) => this.raise("OnCellAction", name, column, rowKey, value),
                onColumnResize: (columnId, width) => {
                    this.columnWidths[columnId] = width;
                    this.raise("OnColumnResize", "ColumnResize", columnId, "", String(width));
                },
            }),
        );
    }

    public getOutputs(): IOutputs {
        return {
            SelectedKeys: Array.from(this.selected).join(","),
            EventName: this.eventName,
            EventColumn: this.eventColumn,
            EventRowKey: this.eventRowKey,
            EventValue: this.eventValue,
            ColumnWidths: JSON.stringify(this.columnWidths),
            ...this.size.outputs(),
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
