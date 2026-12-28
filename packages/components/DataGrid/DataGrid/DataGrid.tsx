import * as React from "react";
import {
    Avatar,
    Badge,
    BadgeProps,
    Button,
    DataGrid as FluentDataGrid,
    DataGridBody,
    DataGridCell,
    DataGridCellFocusMode,
    DataGridContextValue,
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
    TableColumnId,
    TableColumnSizingOptions,
    TableRowId,
    createTableColumn,
} from "@fluentui/react-components";
import { DatasetItem } from "../../../core/dataset";
import { iconElement } from "../../../core/icons";

export type CellType = "text" | "link" | "badge" | "actions";
export type MediaType = "icon" | "image";
export type SortDirection = "ascending" | "descending";

export interface Row {
    key: string;
    values: Record<string, string>;
}

export interface ColumnMeta {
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
    mediaField?: string;
    mediaType?: MediaType;
}

export interface DataGridViewProps {
    columns: ColumnMeta[];
    rows: Row[];
    actions: DatasetItem[];
    ariaLabel: string | undefined;
    disabled: boolean;
    clientSort: boolean;
    inlineActions: boolean;
    rowContextMenu: boolean;
    compositeFocusMode: boolean;
    selectionMode: string;
    selected: Set<string>;
    sortColumn: string | undefined;
    sortDirection: SortDirection;
    size: "small" | "medium" | "extra-small";
    subtleSelection: boolean;
    selectionAppearance: "brand" | "neutral";
    resizableColumnsAutoFit: boolean;
    columnWidths: Record<string, number>;
    rootRef: (el: HTMLElement | null) => void;
    onSortChange: (column: string, direction: SortDirection) => void;
    onSelectionChange: (keys: string[]) => void;
    onRowClick: (rowKey: string) => void;
    onCellAction: (name: "RowAction" | "LinkClick", column: string, rowKey: string, value: string) => void;
    onColumnResize: (columnId: string, width: number) => void;
}

const BADGE_COLORS = ["brand", "danger", "important", "informative", "severe", "subtle", "success", "warning"];
const BADGE_APPEARANCES = ["filled", "ghost", "outline", "tint"];

const firstNonEmpty = (...values: (string | undefined)[]): string => values.find((v) => !!v) ?? "";

export const pick = <T extends string>(allowed: string[], value: string | undefined, fallback: T): T =>
    (value && allowed.includes(value.toLowerCase()) ? value.toLowerCase() : fallback) as T;

/** A cell's own content has at most one focusable element (the action menu trigger, or the
 * link) except the first text column when InlineRowActions is on, which can carry several
 * (one per RowActions entry) - see Fluent's own FocusableElementsInCells guidance. */
function cellFocusMode(col: ColumnMeta, inlineActionsHere: boolean): DataGridCellFocusMode | undefined {
    if (inlineActionsHere) return "group";
    if (col.cellType === "actions" || col.cellType === "link") return "none";
    return undefined;
}

export const DataGridView = (props: DataGridViewProps): React.ReactElement => {
    const { columns } = props;

    // Column/row definitions are rebuilt only when their own content actually changes (not on
    // every PCF updateView call, which passes fresh array instances every time even when nothing
    // relevant changed) - callbacks are read through this ref instead of being closed over
    // directly, so a new callback identity alone never forces a rebuild. Matches the real
    // Memoization story's goal (avoid re-rendering cells that didn't actually change) adapted to
    // this control's use of DataGridBody's own row/cell abstraction rather than a hand-rolled Table.
    const latestProps = React.useRef(props);
    latestProps.current = props;

    const renderActionsMenu = React.useCallback((row: Row): React.ReactElement => {
        const p = latestProps.current;
        return (
            <Menu>
                <MenuTrigger disableButtonEnhancement>
                    <Button
                        appearance="subtle"
                        size="small"
                        disabled={p.disabled}
                        aria-label="More actions"
                        icon={iconElement("MoreHorizontal")}
                        onClick={(ev: React.MouseEvent) => ev.stopPropagation()}
                    />
                </MenuTrigger>
                <MenuPopover>
                    <MenuList>
                        {p.actions.map((a) => (
                            <MenuItem
                                key={a.key}
                                disabled={a.disabled}
                                icon={iconElement(a.iconName)}
                                onClick={(ev: React.MouseEvent) => {
                                    ev.stopPropagation();
                                    p.onCellAction("RowAction", "", row.key, a.key);
                                }}
                            >
                                {a.text}
                            </MenuItem>
                        ))}
                    </MenuList>
                </MenuPopover>
            </Menu>
        );
    }, []);

    const renderCell = React.useCallback(
        (col: ColumnMeta, row: Row, inlineActions: React.ReactElement | undefined): React.ReactElement => {
            const p = latestProps.current;
            const value = row.values[col.id] ?? "";
            if (col.cellType === "actions") {
                return renderActionsMenu(row);
            }
            if (col.cellType === "badge") {
                const color = pick<NonNullable<BadgeProps["color"]>>(
                    BADGE_COLORS,
                    firstNonEmpty(col.badgeColorField ? row.values[col.badgeColorField] : undefined, col.badgeColor),
                    "brand",
                );
                const appearance = pick<NonNullable<BadgeProps["appearance"]>>(BADGE_APPEARANCES, col.badgeAppearance, "tint");
                return <Badge color={color} appearance={appearance}>{value}</Badge>;
            }
            if (col.cellType === "link") {
                const href = firstNonEmpty(col.hrefField ? row.values[col.hrefField] : undefined, value);
                return (
                    <Link
                        href={href || undefined}
                        disabled={p.disabled}
                        onClick={(ev: React.MouseEvent) => {
                            ev.stopPropagation();
                            p.onCellAction("LinkClick", col.id, row.key, href);
                        }}
                    >
                        {value}
                    </Link>
                );
            }
            const secondary = col.secondaryField ? row.values[col.secondaryField] : undefined;
            const mediaValue = col.mediaField ? row.values[col.mediaField] : undefined;
            const media = mediaValue
                ? col.mediaType === "image"
                    ? <Avatar image={{ src: mediaValue }} name={value || mediaValue} />
                    : iconElement(mediaValue)
                : undefined;
            return (
                <>
                    <TableCellLayout truncate media={media} description={firstNonEmpty(secondary) || undefined}>
                        {value}
                    </TableCellLayout>
                    {inlineActions}
                </>
            );
        },
        [renderActionsMenu],
    );

    const firstTextId = columns.find((c) => c.cellType === "text")?.id;
    const anySortable = columns.some((c) => c.sortable);
    const anyResizable = columns.some((c) => c.resizable);

    const columnsKey = JSON.stringify(columns);
    const actionsKey = JSON.stringify(props.actions);

    const { defs, sizing, focusModeById } = React.useMemo(() => {
        const p = latestProps.current;
        const nextDefs: TableColumnDefinition<Row>[] = columns.map((col) =>
            createTableColumn<Row>({
                columnId: col.id,
                compare:
                    p.clientSort && col.sortable
                        ? (a, b) => (a.values[col.id] ?? "").localeCompare(b.values[col.id] ?? "", undefined, { numeric: true })
                        : undefined,
                renderHeaderCell: () => (col.cellType === "actions" ? "" : col.name),
                renderCell: (row) =>
                    renderCell(
                        col,
                        row,
                        p.inlineActions && col.id === firstTextId ? (
                            <TableCellActions>
                                {p.actions.map((a) => (
                                    <Button
                                        key={a.key}
                                        appearance="subtle"
                                        size="small"
                                        disabled={p.disabled || a.disabled}
                                        aria-label={a.text}
                                        icon={iconElement(a.iconName)}
                                        onClick={(ev: React.MouseEvent) => {
                                            ev.stopPropagation();
                                            p.onCellAction("RowAction", "", row.key, a.key);
                                        }}
                                    >
                                        {a.iconName ? undefined : a.text}
                                    </Button>
                                ))}
                            </TableCellActions>
                        ) : undefined,
                    ),
            }),
        );

        const nextSizing: TableColumnSizingOptions = {};
        const nextFocusModeById = new Map<TableColumnId, DataGridCellFocusMode | undefined>();
        columns.forEach((c) => {
            if (c.width || c.minWidth) {
                nextSizing[c.id] = { idealWidth: c.width, defaultWidth: c.width, minWidth: c.minWidth ?? 40 };
            }
            nextFocusModeById.set(c.id, cellFocusMode(c, p.inlineActions && c.id === firstTextId));
        });

        return { defs: nextDefs, sizing: nextSizing, focusModeById: nextFocusModeById };
        // columnsKey/actionsKey stand in for columns/props.actions (new array instances every
        // render); clientSort/inlineActions/disabled are cheap booleans compared directly.
    }, [columnsKey, actionsKey, props.clientSort, props.inlineActions, props.disabled, firstTextId, renderCell]);

    // Fluent's own guidance (DataGridDescription.md) says single-selection radios must carry their
    // position/total via selectionCell so assistive tech can announce them; DataGridBody's render
    // function gets no index, so track it ourselves across this one synchronous render pass.
    let singleSelectIndex = 0;

    // User-resized widths (props.columnWidths, tracked by the host control across renders) take
    // priority over the column-definition defaults computed above, so a resize sticks instead of
    // reverting to its Columns-dataset width on the next render.
    const effectiveSizing = React.useMemo(() => {
        const merged: TableColumnSizingOptions = { ...sizing };
        Object.entries(props.columnWidths).forEach(([id, width]) => {
            merged[id] = { ...merged[id], idealWidth: width, defaultWidth: width };
        });
        return merged;
    }, [sizing, props.columnWidths]);

    return (
        <div style={{ overflowX: "auto", width: "100%" }} ref={props.rootRef}>
            <FluentDataGrid
                items={props.rows}
                columns={defs}
                getRowId={(row: Row) => row.key}
                size={props.size}
                sortable={anySortable}
                sortState={props.sortColumn ? { sortColumn: props.sortColumn, sortDirection: props.sortDirection } : undefined}
                onSortChange={(_ev, state) => props.onSortChange(String(state.sortColumn), state.sortDirection)}
                selectionMode={props.selectionMode === "none" ? undefined : (props.selectionMode as "single" | "multiselect")}
                selectedItems={props.selected}
                onSelectionChange={(_ev, data) => props.onSelectionChange(Array.from(data.selectedItems).map(String))}
                subtleSelection={props.subtleSelection}
                selectionAppearance={props.selectionAppearance}
                focusMode={props.compositeFocusMode ? "composite" : "cell"}
                resizableColumns={anyResizable}
                columnSizingOptions={effectiveSizing}
                onColumnResize={(_ev, data) => props.onColumnResize(String(data.columnId), data.width)}
                resizableColumnsOptions={{ autoFitColumns: props.resizableColumnsAutoFit }}
                aria-label={props.ariaLabel ?? undefined}
                style={{ width: "100%", minWidth: 0 }}
            >
                <DataGridHeader>
                    <DataGridRow>
                        {(
                            { renderHeaderCell, columnId }: { renderHeaderCell: () => React.ReactNode; columnId: TableColumnId },
                            dataGrid: DataGridContextValue,
                        ) =>
                            // Fluent's own ResizableColumns docs: mouse-only resizing has no keyboard path on its
                            // own, so a context menu on the header cell offers "Keyboard Column Resizing", which
                            // calls columnSizing_unstable.enableKeyboardMode to let arrow keys resize instead.
                            dataGrid.resizableColumns ? (
                                <Menu openOnContext>
                                    <MenuTrigger>
                                        <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
                                    </MenuTrigger>
                                    <MenuPopover>
                                        <MenuList>
                                            <MenuItem onClick={dataGrid.columnSizing_unstable.enableKeyboardMode(columnId)}>
                                                Keyboard Column Resizing
                                            </MenuItem>
                                        </MenuList>
                                    </MenuPopover>
                                </Menu>
                            ) : (
                                <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
                            )
                        }
                    </DataGridRow>
                </DataGridHeader>
                <DataGridBody>
                    {({ item, rowId }: { item: Row; rowId: TableRowId }) => {
                        const row = (
                            <DataGridRow
                                key={rowId}
                                onClick={() => props.onRowClick(String(rowId))}
                                selectionCell={
                                    props.selectionMode === "single"
                                        ? {
                                              radioIndicator: {
                                                  "aria-posinset": ++singleSelectIndex,
                                                  "aria-setsize": props.rows.length,
                                              },
                                          }
                                        : undefined
                                }
                            >
                                {({ renderCell: renderRowCell, columnId }: { renderCell: (row: Row) => React.ReactNode; columnId: TableColumnId }) => (
                                    <DataGridCell focusMode={focusModeById.get(columnId)}>{renderRowCell(item)}</DataGridCell>
                                )}
                            </DataGridRow>
                        );
                        // openOnContext only merges onContextMenu/onMouseEnter/onMouseLeave/onMouseMove/onMouseOver
                        // onto the row (confirmed in react-menu's useMenuTrigger.js); the row's own onClick/
                        // onKeyDown selection-toggle handling above is untouched either way.
                        if (!props.rowContextMenu || props.actions.length === 0) {
                            return row;
                        }
                        return (
                            <Menu key={rowId} openOnContext>
                                <MenuTrigger disableButtonEnhancement>{row}</MenuTrigger>
                                <MenuPopover>
                                    <MenuList>
                                        {props.actions.map((a) => (
                                            <MenuItem
                                                key={a.key}
                                                disabled={a.disabled}
                                                icon={iconElement(a.iconName)}
                                                onClick={() => props.onCellAction("RowAction", "", String(rowId), a.key)}
                                            >
                                                {a.text}
                                            </MenuItem>
                                        ))}
                                    </MenuList>
                                </MenuPopover>
                            </Menu>
                        );
                    }}
                </DataGridBody>
            </FluentDataGrid>
        </div>
    );
};
