import { IInputs, IOutputs } from "./generated/ManifestTypes";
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
import type { ToastIntent, ToastPosition, ToastPoliteness } from "@fluentui/react-components";
import { InputEventChannel } from "../../../core/inputEvent";
import { InputEvents } from "./ManifestConstants";
import { parseShow } from "./parseShow";
import { SizeTracker, withSizeReporting } from "../../../core/size";

type StatusHandler = (event: null, data: { status: string }) => void;

interface ToastRequest {
    id: string;
    intent: ToastIntent;
    title: string;
    body: string;
    timeout: number;
    politeness: ToastPoliteness | undefined;
    onStatusChange: StatusHandler;
}

interface ToastApi {
    show: (req: ToastRequest) => void;
    dismiss: (id: string) => void;
    dismissAll: () => void;
}

interface ToastHostProps {
    toasterId: string;
    position: ToastPosition;
    horizontal: number;
    vertical: number;
    limit: number;
    pauseOnHover: boolean;
    pauseOnWindowBlur: boolean;
    inline: boolean;
    showDismiss: boolean;
    dismissLabel: string;
    register: (api: ToastApi | undefined) => void;
}

const INTENTS: ToastIntent[] = ["info", "success", "warning", "error"];

const ToastHost: React.FC<ToastHostProps> = (props) => {
    const { dispatchToast, dismissToast, dismissAllToasts } = useToastController(props.toasterId);
    const latest = React.useRef(props);
    latest.current = props;
    React.useEffect(() => {
        props.register({
            show: (req) => {
                const { showDismiss, dismissLabel } = latest.current;
                const action = showDismiss
                    ? React.createElement(ToastTrigger, null, React.createElement(Link, null, dismissLabel))
                    : undefined;
                dispatchToast(
                    React.createElement(
                        FluentToast,
                        null,
                        React.createElement(ToastTitle, { action }, req.title),
                        req.body ? React.createElement(ToastBody, null, req.body) : undefined,
                    ),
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
        });
        return () => props.register(undefined);
        // registers once per controller identity; `latest` carries the current props
    }, [dispatchToast, dismissToast, dismissAllToasts]);

    return React.createElement(Toaster, {
        toasterId: props.toasterId,
        position: props.position,
        offset: props.horizontal || props.vertical ? { horizontal: props.horizontal, vertical: props.vertical } : undefined,
        limit: props.limit > 0 ? props.limit : undefined,
        pauseOnHover: props.pauseOnHover,
        pauseOnWindowBlur: props.pauseOnWindowBlur,
        inline: props.inline,
    });
};

let instanceCounter = 0;

export class Toast implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private context: ComponentFramework.Context<IInputs>;
    private readonly instance = ++instanceCounter;
    private readonly toasterId = `fluentcat-toaster-${this.instance}`;
    private sequence = 0;
    private api: ToastApi | undefined;
    private pending: ((api: ToastApi) => void)[] = [];
    private readonly active = new Set<string>();
    private lastToastId = "";
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.Show]: (arg) => this.show(arg),
        [InputEvents.Dismiss]: (arg) => {
            const id = arg.trim();
            if (id) this.withApi((api) => api.dismiss(id));
        },
        [InputEvents.DismissAll]: () => this.withApi((api) => api.dismissAll()),
    });

    constructor() {
        // Empty
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.size.attach(context);
        this.context = context;
    }

    private withApi(action: (api: ToastApi) => void): void {
        if (this.api) action(this.api);
        else this.pending.push(action);
    }

    private register = (api: ToastApi | undefined): void => {
        this.api = api;
        if (!api) return;
        const queued = this.pending;
        this.pending = [];
        queued.forEach((run) => run(api));
    };

    private show(arg: string): void {
        const request = parseShow(arg);
        if (!request) return;
        const p = this.context.parameters;
        const id = request.toastId ?? `t${this.instance}-${++this.sequence}`;
        const intent = INTENTS.find((i) => i === request.intent) ?? "info";
        const politeness = p.Politeness.raw;
        this.active.add(id);
        this.lastToastId = id;
        this.notifyOutputChanged();
        this.withApi((api) =>
            api.show({
                id,
                intent,
                title: request.title,
                body: request.body,
                timeout: request.timeout ?? p.DefaultTimeout.raw ?? 3000,
                politeness: politeness === "polite" || politeness === "assertive" ? politeness : undefined,
                onStatusChange: (_event, data) => this.statusChanged(id, data.status),
            }),
        );
    }

    private statusChanged(id: string, status: string): void {
        if ((status !== "dismissed" && status !== "unmounted") || !this.active.delete(id)) return;
        this.eventName = "Dismiss";
        this.eventKey = id;
        this.eventValue = "";
        this.notifyOutputChanged();
        this.context.events.OnDismiss();
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        this.channel.process(p.InputEvent.raw);

        return withSizeReporting(this.size, React.createElement(ToastHost, {
            toasterId: this.toasterId,
            position: (p.Position.raw as ToastPosition | null) ?? "bottom-end",
            horizontal: p.OffsetHorizontal.raw ?? 0,
            vertical: p.OffsetVertical.raw ?? 0,
            limit: p.Limit.raw ?? 0,
            pauseOnHover: p.PauseOnHover.raw ?? false,
            pauseOnWindowBlur: p.PauseOnWindowBlur.raw ?? false,
            inline: p.Inline.raw ?? false,
            showDismiss: p.ShowDismiss.raw ?? true,
            dismissLabel: (p.DismissLabel.raw ?? "").trim() || "Dismiss",
            register: this.register,
        }));
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
            LastToastId: this.lastToastId,
            ToastCount: this.active.size,
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
