import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import {
    Badge,
    BadgeProps,
    Button,
    DataGrid as FluentDataGrid,
    DataGridBody,
    DataGridCell,
    DataGridHeader,
    DataGridHeaderCell,
    DataGridRow,
    Link,
    Menu,
    MenuItem,
    MenuList,
    MenuPopover,
    MenuTrigger,
    TableCellActions,
    TableCellLayout,
    TableColumnDefinition,
    TableColumnSizingOptions,
    createTableColumn,
} from "@fluentui/react-components";
import { DatasetItem, readDatasetItems } from "../../../core/dataset";
import { iconElement } from "../../../core/icons";
import { InputEventChannel } from "../../../core/inputEvent";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { InputEvents } from "./ManifestConstants";

type CellType = "text" | "link" | "badge" | "actions";
type SortDirection = "ascending" | "descending";

interface Row {
    key: string;
    values: Record<string, string>;
}

interface ColumnMeta {
    id: string;
    name: string;
    cellType: CellType;
    sortable: boolean;
    resizable: boolean;
    width?: number;
    minWidth?: number;
    secondaryField?: string;
    hrefField?: string;
    badgeColorField?: string;
    badgeColor?: string;
    badgeAppearance?: string;
}

const BADGE_COLORS = ["brand", "danger", "important", "informative", "severe", "subtle", "success", "warning"];
const BADGE_APPEARANCES = ["filled", "ghost", "outline", "tint"];

const firstNonEmpty = (...values: (string | undefined)[]): string => values.find((v) => !!v) ?? "";

const pick = <T extends string>(allowed: string[], value: string | undefined, fallback: T): T =>
    (value && allowed.includes(value.toLowerCase()) ? value.toLowerCase() : fallback) as T;

export class DataGrid implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private root: HTMLElement | undefined;
    private selected = new Set<string>();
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
        event: "OnSort" | "OnSelect" | "OnChange" | "OnCellAction",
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
        }));
    }

    private readRows(columns: ColumnMeta[]): Row[] {
        const dataset = this.context.parameters.Records;
        if (dataset.loading) return [];
        const fields = new Set<string>();
        for (const c of columns) {
            fields.add(c.id);
            [c.secondaryField, c.hrefField, c.badgeColorField].forEach((f) => f && fields.add(f));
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

    private renderActionsMenu(row: Row, actions: DatasetItem[], disabled: boolean): React.ReactElement {
        return React.createElement(
            Menu,
            null,
            React.createElement(
                MenuTrigger,
                { disableButtonEnhancement: true },
                React.createElement(Button, {
                    appearance: "subtle",
                    size: "small",
                    disabled,
                    "aria-label": "More actions",
                    icon: iconElement("MoreHorizontal"),
                }),
            ),
            React.createElement(
                MenuPopover,
                null,
                React.createElement(
                    MenuList,
                    null,
                    actions.map((a) =>
                        React.createElement(
                            MenuItem,
                            {
                                key: a.key,
                                disabled: a.disabled,
                                icon: iconElement(a.iconName),
                                onClick: () => this.raise("OnCellAction", "RowAction", "", row.key, a.key),
                            },
                            a.text,
                        ),
                    ),
                ),
            ),
        );
    }

    private renderCell(
        col: ColumnMeta,
        row: Row,
        actions: DatasetItem[],
        disabled: boolean,
        inlineActions: React.ReactElement | undefined,
    ): React.ReactElement {
        const value = row.values[col.id] ?? "";
        if (col.cellType === "actions") {
            return this.renderActionsMenu(row, actions, disabled);
        }
        if (col.cellType === "badge") {
            const color = pick<NonNullable<BadgeProps["color"]>>(
                BADGE_COLORS,
                firstNonEmpty(col.badgeColorField ? row.values[col.badgeColorField] : undefined, col.badgeColor),
                "brand",
            );
            const appearance = pick<NonNullable<BadgeProps["appearance"]>>(BADGE_APPEARANCES, col.badgeAppearance, "tint");
            return React.createElement(Badge, { color, appearance }, value);
        }
        if (col.cellType === "link") {
            const href = firstNonEmpty(col.hrefField ? row.values[col.hrefField] : undefined, value);
            return React.createElement(
                Link,
                {
                    href: href || undefined,
                    disabled,
                    onClick: (ev: React.MouseEvent) => {
                        ev.stopPropagation();
                        this.raise("OnCellAction", "LinkClick", col.id, row.key, href);
                    },
                },
                value,
            );
        }
        const secondary = col.secondaryField ? row.values[col.secondaryField] : undefined;
        return React.createElement(
            React.Fragment,
            null,
            React.createElement(
                TableCellLayout,
                { truncate: true, description: firstNonEmpty(secondary) || undefined },
                value,
            ),
            inlineActions,
        );
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        this.channel.process(context.parameters.InputEvent.raw);

        const columns = this.readColumns();
        const rows = this.readRows(columns);
        const actions = readDatasetItems(context.parameters.RowActions);
        const disabled = context.mode.isControlDisabled;
        const clientSort = context.parameters.ClientSideSort.raw ?? true;
        const inline = (context.parameters.InlineRowActions.raw ?? false) && actions.length > 0;
        const selectionMode = context.parameters.SelectionMode.raw ?? "none";
        const firstTextId = columns.find((c) => c.cellType === "text")?.id;
        const anySortable = columns.some((c) => c.sortable);
        const anyResizable = columns.some((c) => c.resizable);

        const defs: TableColumnDefinition<Row>[] = columns.map((col) =>
            createTableColumn<Row>({
                columnId: col.id,
                compare:
                    clientSort && col.sortable
                        ? (a, b) => (a.values[col.id] ?? "").localeCompare(b.values[col.id] ?? "", undefined, { numeric: true })
                        : undefined,
                renderHeaderCell: () => (col.cellType === "actions" ? "" : col.name),
                renderCell: (row) =>
                    this.renderCell(
                        col,
                        row,
                        actions,
                        disabled,
                        inline && col.id === firstTextId
                            ? React.createElement(
                                  TableCellActions,
                                  null,
                                  actions.map((a) =>
                                      React.createElement(
                                          Button,
                                          {
                                              key: a.key,
                                              appearance: "subtle",
                                              size: "small",
                                              disabled: disabled || a.disabled,
                                              "aria-label": a.text,
                                              icon: iconElement(a.iconName),
                                              onClick: (ev: React.MouseEvent) => {
                                                  ev.stopPropagation();
                                                  this.raise("OnCellAction", "RowAction", "", row.key, a.key);
                                              },
                                          },
                                          a.iconName ? undefined : a.text,
                                      ),
                                  ),
                              )
                            : undefined,
                    ),
            }),
        );

        const sizing: TableColumnSizingOptions = {};
        columns.forEach((c) => {
            if (c.width || c.minWidth) {
                sizing[c.id] = { idealWidth: c.width, defaultWidth: c.width, minWidth: c.minWidth ?? 40 };
            }
        });

        const grid = React.createElement(
            FluentDataGrid,
            {
                items: rows,
                columns: defs,
                getRowId: (row: Row) => row.key,
                size: context.parameters.Size.raw ?? "medium",
                sortable: anySortable,
                sortState: this.sortColumn ? { sortColumn: this.sortColumn, sortDirection: this.sortDirection } : undefined,
                onSortChange: (_ev, state) => {
                    this.sortColumn = String(state.sortColumn);
                    this.sortDirection = state.sortDirection;
                    this.raise("OnSort", "Sort", this.sortColumn, "", state.sortDirection);
                },
                selectionMode: selectionMode === "none" ? undefined : selectionMode,
                selectedItems: this.selected,
                onSelectionChange: (_ev, data) => {
                    this.selected = new Set(Array.from(data.selectedItems).map(String));
                    this.raise("OnChange", "Select", "", "", Array.from(this.selected).join(","));
                },
                subtleSelection: context.parameters.SubtleSelection.raw ?? false,
                resizableColumns: anyResizable,
                columnSizingOptions: sizing,
                style: { width: "100%", minWidth: 0 },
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
                // inside the same object (TS2769 otherwise).
                /* eslint-disable react/no-children-prop */
                React.createElement(DataGridRow, {
                    key: rowId,
                    onClick: () => this.raise("OnSelect", "Select", "", rowId, ""),
                    children: ({ renderCell }: { renderCell: (row: Row) => React.ReactNode }) =>
                        React.createElement(DataGridCell, null, renderCell(item)),
                }),
                /* eslint-enable react/no-children-prop */
            ),
        );

        return withSizeReporting(
            this.size,
            React.createElement(
                "div",
                {
                    style: { overflowX: "auto", width: "100%" },
                    ref: (el: HTMLElement | null) => {
                        this.root = el ?? undefined;
                    },
                },
                grid,
            ),
        );
    }

    public getOutputs(): IOutputs {
        return {
            SelectedKeys: Array.from(this.selected).join(","),
            EventName: this.eventName,
            EventColumn: this.eventColumn,
            EventRowKey: this.eventRowKey,
            EventValue: this.eventValue,
            ...this.size.outputs(),
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
