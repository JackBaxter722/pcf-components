import * as React from "react";
import {
    Button,
    MessageBar as FluentMessageBar,
    MessageBarActions,
    MessageBarBody,
    MessageBarGroup,
    MessageBarTitle,
} from "@fluentui/react-components";
import type { MessageBarIntent } from "@fluentui/react-components";
import { DatasetItem } from "../../../core/dataset";
import { Store, useStore } from "../../../core/store";

export interface MessageRow {
    item: DatasetItem;
    title?: string;
    actionLabel?: string;
    dismissible: boolean;
}

export interface MessageBarViewProps {
    rows: MessageRow[];
    dismissed: Store<string[]>;
    layout: "auto" | "multiline" | "singleline";
    shape: "rounded" | "square";
    politeness: "polite" | "assertive" | undefined;
    animate: "exit-only" | "both";
    dismissLabel: string;
    onAction: (item: DatasetItem) => void;
    onDismiss: (item: DatasetItem) => void;
}

const INTENTS: MessageBarIntent[] = ["info", "success", "warning", "error"];

function toIntent(raw: string): MessageBarIntent {
    const value = raw.toLowerCase();
    return INTENTS.find((i) => i === value) ?? "info";
}

export const MessageBarView: React.FC<MessageBarViewProps> = (props) => {
    const dismissed = useStore(props.dismissed);
    const visible = props.rows.filter((r) => !dismissed.includes(r.item.key));
    return (
        <MessageBarGroup animate={props.animate}>
            {visible.map((row) => {
                const { item } = row;
                const showActions = !!row.actionLabel || row.dismissible;
                return (
                    <FluentMessageBar
                        key={item.key}
                        intent={toIntent(item.itemType)}
                        layout={props.layout}
                        shape={props.shape}
                        politeness={props.politeness}
                    >
                        <MessageBarBody>
                            {row.title ? <MessageBarTitle>{row.title}</MessageBarTitle> : undefined}
                            {item.text}
                        </MessageBarBody>
                        {showActions ? (
                            <MessageBarActions
                                containerAction={
                                    row.dismissible ? (
                                        <Button
                                            appearance="transparent"
                                            size="small"
                                            aria-label={props.dismissLabel}
                                            onClick={() => props.onDismiss(item)}
                                        >
                                            ✕
                                        </Button>
                                    ) : undefined
                                }
                            >
                                {row.actionLabel ? (
                                    <Button onClick={() => props.onAction(item)}>{row.actionLabel}</Button>
                                ) : undefined}
                            </MessageBarActions>
                        ) : undefined}
                    </FluentMessageBar>
                );
            })}
        </MessageBarGroup>
    );
};
