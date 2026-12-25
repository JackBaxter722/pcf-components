import * as React from "react";
import {
    Avatar,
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
    selectionMode: string;
    selected: Set<string>;
    sortColumn: string | undefined;
    sortDirection: SortDirection;
    size: "small" | "medium" | "extra-small";
    subtleSelection: boolean;
    rootRef: (el: HTMLElement | null) => void;
    onSortChange: (column: string, direction: SortDirection) => void;
    onSelectionChange: (keys: string[]) => void;
    onRowClick: (rowKey: string) => void;
    onCellAction: (name: "RowAction" | "LinkClick", column: string, rowKey: string, value: string) => void;
}

const BADGE_COLORS = ["brand", "danger", "important", "informative", "severe", "subtle", "success", "warning"];
const BADGE_APPEARANCES = ["filled", "ghost", "outline", "tint"];

const firstNonEmpty = (...values: (string | undefined)[]): string => values.find((v) => !!v) ?? "";

export const pick = <T extends string>(allowed: string[], value: string | undefined, fallback: T): T =>
    (value && allowed.includes(value.toLowerCase()) ? value.toLowerCase() : fallback) as T;

export const DataGridView = (props: DataGridViewProps): React.ReactElement => {
    const { columns, actions, disabled } = props;

    const renderActionsMenu = (row: Row): React.ReactElement => (
        <Menu>
            <MenuTrigger disableButtonEnhancement>
                <Button
                    appearance="subtle"
                    size="small"
                    disabled={disabled}
                    aria-label="More actions"
                    icon={iconElement("MoreHorizontal")}
                    onClick={(ev: React.MouseEvent) => ev.stopPropagation()}
                />
            </MenuTrigger>
            <MenuPopover>
                <MenuList>
                    {actions.map((a) => (
                        <MenuItem
                            key={a.key}
                            disabled={a.disabled}
                            icon={iconElement(a.iconName)}
                            onClick={(ev: React.MouseEvent) => {
                                ev.stopPropagation();
                                props.onCellAction("RowAction", "", row.key, a.key);
                            }}
                        >
                            {a.text}
                        </MenuItem>
                    ))}
                </MenuList>
            </MenuPopover>
        </Menu>
    );

    const renderCell = (col: ColumnMeta, row: Row, inlineActions: React.ReactElement | undefined): React.ReactElement => {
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
                    disabled={disabled}
                    onClick={(ev: React.MouseEvent) => {
                        ev.stopPropagation();
                        props.onCellAction("LinkClick", col.id, row.key, href);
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
    };

    const firstTextId = columns.find((c) => c.cellType === "text")?.id;
    const anySortable = columns.some((c) => c.sortable);
    const anyResizable = columns.some((c) => c.resizable);

    const defs: TableColumnDefinition<Row>[] = columns.map((col) =>
        createTableColumn<Row>({
            columnId: col.id,
            compare:
                props.clientSort && col.sortable
                    ? (a, b) => (a.values[col.id] ?? "").localeCompare(b.values[col.id] ?? "", undefined, { numeric: true })
                    : undefined,
            renderHeaderCell: () => (col.cellType === "actions" ? "" : col.name),
            renderCell: (row) =>
                renderCell(
                    col,
                    row,
                    props.inlineActions && col.id === firstTextId ? (
                        <TableCellActions>
                            {actions.map((a) => (
                                <Button
                                    key={a.key}
                                    appearance="subtle"
                                    size="small"
                                    disabled={disabled || a.disabled}
                                    aria-label={a.text}
                                    icon={iconElement(a.iconName)}
                                    onClick={(ev: React.MouseEvent) => {
                                        ev.stopPropagation();
                                        props.onCellAction("RowAction", "", row.key, a.key);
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

    const sizing: TableColumnSizingOptions = {};
    columns.forEach((c) => {
        if (c.width || c.minWidth) {
            sizing[c.id] = { idealWidth: c.width, defaultWidth: c.width, minWidth: c.minWidth ?? 40 };
        }
    });

    // Fluent's own guidance (DataGridDescription.md) says single-selection radios must carry their
    // position/total via selectionCell so assistive tech can announce them; DataGridBody's render
    // function gets no index, so track it ourselves across this one synchronous render pass.
    let singleSelectIndex = 0;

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
                resizableColumns={anyResizable}
                columnSizingOptions={sizing}
                aria-label={props.ariaLabel ?? undefined}
                style={{ width: "100%", minWidth: 0 }}
            >
                <DataGridHeader>
                    <DataGridRow>
                        {({ renderHeaderCell }: { renderHeaderCell: () => React.ReactNode }) => (
                            <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
                        )}
                    </DataGridRow>
                </DataGridHeader>
                <DataGridBody>
                    {({ item, rowId }: { item: Row; rowId: TableRowId }) => (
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
                            {({ renderCell: renderRowCell }: { renderCell: (row: Row) => React.ReactNode }) => (
                                <DataGridCell>{renderRowCell(item)}</DataGridCell>
                            )}
                        </DataGridRow>
                    )}
                </DataGridBody>
            </FluentDataGrid>
        </div>
    );
};
