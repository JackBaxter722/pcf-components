import * as React from "react";
import {
    Link,
    Toast as FluentToast,
    ToastBody,
    Toaster,
    ToastTitle,
    ToastTrigger,
    useToastController,
} from "@fluentui/react-components";
import type { ToastIntent, ToastPosition, ToastPoliteness, ToastProps } from "@fluentui/react-components";

export type StatusHandler = (event: null, data: { status: string }) => void;

export interface ToastRequest {
    id: string;
    intent: ToastIntent;
    title: string;
    body: string;
    timeout: number;
    politeness: ToastPoliteness | undefined;
    onStatusChange: StatusHandler;
}

export interface ToastApi {
    show: (req: ToastRequest) => void;
    dismiss: (id: string) => void;
    dismissAll: () => void;
    pause: (id: string) => void;
    play: (id: string) => void;
}

export interface ToastViewProps {
    toasterId: string;
    position: ToastPosition;
    horizontal: number;
    vertical: number;
    limit: number;
    pauseOnHover: boolean;
    pauseOnWindowBlur: boolean;
    inline: boolean;
    appearance: ToastProps["appearance"];
    showDismiss: boolean;
    dismissLabel: string;
    register: (api: ToastApi | undefined) => void;
}

export const ToastView: React.FC<ToastViewProps> = (props) => {
    const { dispatchToast, dismissToast, dismissAllToasts, pauseToast, playToast } = useToastController(props.toasterId);
    const latest = React.useRef(props);
    latest.current = props;
    React.useEffect(() => {
        props.register({
            show: (req) => {
                const { showDismiss, dismissLabel } = latest.current;
                const action = showDismiss
                    ? <ToastTrigger><Link>{dismissLabel}</Link></ToastTrigger>
                    : undefined;
                dispatchToast(
                    <FluentToast appearance={latest.current.appearance}>
                        <ToastTitle action={action}>{req.title}</ToastTitle>
                        {req.body ? <ToastBody>{req.body}</ToastBody> : undefined}
                    </FluentToast>,
                    {
                        toastId: req.id,
                        intent: req.intent,
                        timeout: req.timeout,
                        politeness: req.politeness,
                        onStatusChange: req.onStatusChange as never,
                    },
                );
            },
            dismiss: dismissToast,
            dismissAll: dismissAllToasts,
            pause: pauseToast,
            play: playToast,
        });
        return () => props.register(undefined);
        // registers once per controller identity; `latest` carries the current props
    }, [dispatchToast, dismissToast, dismissAllToasts, pauseToast, playToast]);

    return (
        <Toaster
            toasterId={props.toasterId}
            position={props.position}
            offset={props.horizontal || props.vertical ? { horizontal: props.horizontal, vertical: props.vertical } : undefined}
            limit={props.limit > 0 ? props.limit : undefined}
            pauseOnHover={props.pauseOnHover}
            pauseOnWindowBlur={props.pauseOnWindowBlur}
            inline={props.inline}
        />
    );
};
