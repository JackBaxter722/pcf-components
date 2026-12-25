import * as React from "react";
import {
    Button,
    ButtonProps,
    Dialog as FluentDialog,
    DialogActions,
    DialogBody,
    DialogContent,
    DialogOpenChangeData,
    DialogSurface,
    DialogTitle,
} from "@fluentui/react-components";
import { OpenState, useOpenState } from "../../../core/openState";

export interface DialogViewProps {
    state: OpenState;
    modalType: "modal" | "non-modal" | "alert";
    title: string;
    body: string;
    confirmLabel: string;
    showCancel: boolean;
    cancelLabel: string;
    confirmAppearance: ButtonProps["appearance"];
    onConfirm: () => void;
    onCancel: () => void;
    onDismiss: () => void;
}

export const DialogView: React.FC<DialogViewProps> = (props) => {
    const open = useOpenState(props.state);

    const handleOpenChange = (_event: unknown, data: DialogOpenChangeData): void => {
        if (data.open) return;
        if (data.type === "escapeKeyDown" || data.type === "backdropClick") props.onDismiss();
    };

    return (
        <FluentDialog open={open} modalType={props.modalType} onOpenChange={handleOpenChange}>
            <DialogSurface>
                <DialogBody>
                    <DialogTitle>{props.title}</DialogTitle>
                    <DialogContent>{props.body}</DialogContent>
                    <DialogActions>
                        {props.showCancel ? (
                            <Button appearance="secondary" onClick={props.onCancel}>
                                {props.cancelLabel}
                            </Button>
                        ) : undefined}
                        <Button appearance={props.confirmAppearance} onClick={props.onConfirm}>
                            {props.confirmLabel}
                        </Button>
                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </FluentDialog>
    );
};
