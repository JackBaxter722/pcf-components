import * as React from "react";
import { Button, typographyStyles } from "@fluentui/react-components";
import { DatasetItem } from "../../../core/dataset";
import { iconElement } from "../../../core/icons";

export interface DragReorderListViewProps {
    items: DatasetItem[];
    onReorder: (orderedKeys: string[]) => void;
}

function reconcileOrder(prevOrder: string[], items: DatasetItem[]): string[] {
    const currentKeys = new Set(items.map((i) => i.key));
    const kept = prevOrder.filter((k) => currentKeys.has(k));
    const known = new Set(kept);
    const added = items.map((i) => i.key).filter((k) => !known.has(k));
    return [...kept, ...added];
}

function swapAdjacent(order: string[], key: string, direction: -1 | 1): string[] {
    const from = order.indexOf(key);
    const to = from + direction;
    if (from === -1 || to < 0 || to >= order.length) return order;
    const next = order.slice();
    [next[from], next[to]] = [next[to], next[from]];
    return next;
}

/** Inserts `key` among the other keys at the slot implied by `cursorY`, using each other row's
 * current midpoint. Operates on `others` (every key except `key`) so the insertion index maps
 * directly onto the resulting array - no off-by-one adjustment for the removed slot is needed. */
function reorderByCursor(order: string[], key: string, cursorY: number, rectOf: (k: string) => DOMRect | undefined): string[] {
    const others = order.filter((k) => k !== key);
    let insertAt = others.length;
    for (let i = 0; i < others.length; i++) {
        const rect = rectOf(others[i]);
        if (!rect) continue;
        const midpoint = rect.top + rect.height / 2;
        if (cursorY < midpoint) {
            insertAt = i;
            break;
        }
    }
    const next = others.slice();
    next.splice(insertAt, 0, key);
    return next;
}

export const DragReorderListView = ({ items, onReorder }: DragReorderListViewProps): React.ReactElement => {
    const byKey = React.useMemo(() => new Map(items.map((i) => [i.key, i])), [items]);
    const [order, setOrder] = React.useState<string[]>(() => items.map((i) => i.key));
    const orderRef = React.useRef(order);
    orderRef.current = order;

    // Re-reconcile only when the set of item keys actually changes, not on every render.
    const keySignature = items.map((i) => i.key).join("\u0000");
    React.useEffect(() => {
        setOrder((prev) => reconcileOrder(prev, items));
    }, [keySignature]);

    const rowRefs = React.useRef(new Map<string, HTMLDivElement>());
    const draggingKeyRef = React.useRef<string | null>(null);

    const commit = (next: string[]): void => {
        setOrder(next);
        onReorder(next);
    };

    const onGripMouseDown = (key: string) => (e: React.MouseEvent): void => {
        if (byKey.get(key)?.disabled) return;
        e.preventDefault();
        draggingKeyRef.current = key;

        const onMouseMove = (moveEvent: MouseEvent): void => {
            const dragging = draggingKeyRef.current;
            if (!dragging) return;
            const next = reorderByCursor(orderRef.current, dragging, moveEvent.clientY, (k) => rowRefs.current.get(k)?.getBoundingClientRect());
            orderRef.current = next;
            setOrder(next);
        };

        const onMouseUp = (): void => {
            document.removeEventListener("mousemove", onMouseMove);
            document.removeEventListener("mouseup", onMouseUp);
            draggingKeyRef.current = null;
            onReorder(orderRef.current);
        };

        document.addEventListener("mousemove", onMouseMove);
        document.addEventListener("mouseup", onMouseUp);
    };

    const onRowKeyDown = (key: string) => (e: React.KeyboardEvent): void => {
        if (byKey.get(key)?.disabled) return;
        if (!e.altKey) return;
        if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
        e.preventDefault();
        const next = swapAdjacent(orderRef.current, key, e.key === "ArrowUp" ? -1 : 1);
        if (next !== orderRef.current) commit(next);
    };

    const reorderIcon = iconElement("ReorderHandle");

    return (
        <div style={{ display: "flex", flexDirection: "column" }}>
            {order.map((key) => {
                const item = byKey.get(key);
                if (!item) return null;
                const icon = iconElement(item.iconName);
                return (
                    <div
                        key={key}
                        ref={(el) => {
                            if (el) rowRefs.current.set(key, el);
                            else rowRefs.current.delete(key);
                        }}
                        role="listitem"
                        aria-roledescription="Reorderable item"
                        aria-label={item.text}
                        tabIndex={item.disabled ? -1 : 0}
                        aria-disabled={item.disabled || undefined}
                        onKeyDown={onRowKeyDown(key)}
                        style={{
                            display: "flex",
                            alignItems: "center",
                            gap: 8,
                            padding: "6px 8px",
                            borderRadius: 4,
                            opacity: item.disabled ? 0.5 : 1,
                        }}
                    >
                        <Button
                            appearance="subtle"
                            icon={reorderIcon}
                            aria-label={`Drag to reorder ${item.text}, or press Alt+Up or Alt+Down`}
                            disabled={item.disabled}
                            onMouseDown={onGripMouseDown(key)}
                            style={{ cursor: item.disabled ? undefined : "grab" }}
                        />
                        {icon ? <span style={{ display: "flex", flexShrink: 0 }}>{icon}</span> : null}
                        <div style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column" }}>
                            <span style={typographyStyles.body1}>{item.text}</span>
                            {item.secondaryText ? <span style={{ ...typographyStyles.caption1, opacity: 0.75 }}>{item.secondaryText}</span> : null}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
