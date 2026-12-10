import * as React from "react";
import {
    Button,
    DrawerBody,
    DrawerHeader,
    DrawerHeaderTitle,
    InlineDrawer,
} from "@fluentui/react-components";
import { DatasetItem } from "../../../core/dataset";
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
}

export const DrawerView: React.FC<DrawerViewProps> = (props) => {
    const open = useOpenState(props.state);
    const closeButton = props.showClose ? (
        <Button appearance="subtle" aria-label={props.closeLabel} onClick={props.onDismiss}>
            ✕
        </Button>
    ) : undefined;
    return (
        <InlineDrawer
            open={open}
            position={props.position}
            size={props.size}
            separator={props.separator}
            unmountOnClose={props.unmountOnClose}
            style={props.customSize > 0 ? ({ "--fui-Drawer--size": `${props.customSize}px` } as React.CSSProperties) : undefined}
        >
            <DrawerHeader>
                <DrawerHeaderTitle action={closeButton}>{props.title}</DrawerHeaderTitle>
            </DrawerHeader>
            <DrawerBody>
                {props.body ? <p key="body">{props.body}</p> : undefined}
                {props.items.length ? (
                    <ul key="items" style={{ listStyle: "none", margin: 0, padding: 0 }}>
                        {props.items.map((item) => (
                            <li key={item.key} style={{ padding: "4px 0" }}>
                                <div>{item.text}</div>
                                {item.secondaryText ? <div style={{ opacity: 0.7, fontSize: 12 }}>{item.secondaryText}</div> : undefined}
                            </li>
                        ))}
                    </ul>
                ) : undefined}
            </DrawerBody>
        </InlineDrawer>
    );
};
