import * as React from "react";
import {
    Button,
    DrawerBody,
    DrawerHeader,
    DrawerHeaderTitle,
    InlineDrawer,
} from "@fluentui/react-components";
import { DatasetItem } from "../../../core/dataset";
import { iconElement } from "../../../core/icons";
import { OpenState, useOpenState } from "../../../core/openState";

export interface DrawerViewProps {
    state: OpenState;
    position: "start" | "end";
    size: "small" | "medium" | "large" | "full";
    customSize: number;
    separator: boolean;
    showClose: boolean;
    closeLabel: string;
    title: string;
    body: string;
    unmountOnClose: boolean;
    items: DatasetItem[];
    onDismiss: () => void;
    onSelect: (item: DatasetItem) => void;
}

let drawerTitleCounter = 0;

export const DrawerView: React.FC<DrawerViewProps> = (props) => {
    const open = useOpenState(props.state);
    const titleIdRef = React.useRef<string>();
    titleIdRef.current ??= `drawer-title-${++drawerTitleCounter}`;
    const titleId = titleIdRef.current;
    const closeButton = props.showClose ? (
        <Button appearance="subtle" aria-label={props.closeLabel} icon={iconElement("Dismiss")} onClick={props.onDismiss} />
    ) : undefined;
    return (
        <InlineDrawer
            // Fluent's own DrawerBestPractices.md: InlineDrawer "renders a plain div and does not
            // imply any accessibility semantics by default... consider using role='region' for
            // large page-level drawers." With a visible title and no role/name at all otherwise,
            // this gives assistive tech a landmark pointing at that title.
            role={props.title ? "region" : undefined}
            aria-labelledby={props.title ? titleId : undefined}
            open={open}
            position={props.position}
            size={props.size}
            separator={props.separator}
            unmountOnClose={props.unmountOnClose}
            style={props.customSize > 0 ? ({ "--fui-Drawer--size": `${props.customSize}px` } as React.CSSProperties) : undefined}
        >
            <DrawerHeader>
                <DrawerHeaderTitle id={titleId} action={closeButton}>{props.title}</DrawerHeaderTitle>
            </DrawerHeader>
            <DrawerBody>
                {props.body ? <p key="body">{props.body}</p> : undefined}
                {props.items.length ? (
                    <ul key="items" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                        {props.items.map((item) => {
                            const interactive = item.itemType !== "header" && item.itemType !== "divider" && !item.disabled;
                            const content = (
                                <>
                                    <div>{item.text}</div>
                                    {item.secondaryText ? <div style={{ opacity: 0.7, fontSize: 12 }}>{item.secondaryText}</div> : undefined}
                                </>
                            );
                            return (
                                <li key={item.key} style={{ padding: 0 }}>
                                    {interactive ? (
                                        <button
                                            type="button"
                                            onClick={() => props.onSelect(item)}
                                            style={{
                                                display: "block",
                                                width: "100%",
                                                textAlign: "left",
                                                background: "none",
                                                border: "none",
                                                font: "inherit",
                                                color: "inherit",
                                                cursor: "pointer",
                                                padding: "4px 0",
                                            }}
                                        >
                                            {content}
                                        </button>
                                    ) : (
                                        <div style={{ padding: "4px 0", opacity: item.disabled ? 0.5 : undefined }}>{content}</div>
                                    )}
                                </li>
                            );
                        })}
                    </ul>
                ) : undefined}
            </DrawerBody>
        </InlineDrawer>
    );
};
