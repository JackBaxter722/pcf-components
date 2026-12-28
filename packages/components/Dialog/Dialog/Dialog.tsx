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
    fluidActions: boolean;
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

    // Fluent's Dialog always wires DialogSurface's aria-labelledby to a generated dialog-title id,
    // even when no DialogTitle is rendered -- leaving the dialog unlabeled for screen readers when
    // Title is blank. Per Fluent's own guidance ("add aria-label/aria-labelledby on DialogSurface
    // if there is no DialogTitle"), fall back to an explicit aria-label derived from Body in that case.
    const hasTitle = props.title.trim().length > 0;
    const fallbackLabel = hasTitle ? undefined : props.body.trim() || props.confirmLabel;

    return (
        <FluentDialog open={open} modalType={props.modalType} onOpenChange={handleOpenChange}>
            <DialogSurface aria-label={fallbackLabel}>
                <DialogBody>
                    {hasTitle ? <DialogTitle>{props.title}</DialogTitle> : undefined}
                    <DialogContent>{props.body}</DialogContent>
                    <DialogActions fluid={props.fluidActions}>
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
