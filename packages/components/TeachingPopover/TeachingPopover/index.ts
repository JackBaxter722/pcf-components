import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import {
    Button,
    FluentProvider,
    TeachingPopover as FluentTeachingPopover,
    TeachingPopoverBody,
    TeachingPopoverCarousel,
    TeachingPopoverCarouselCard,
    TeachingPopoverCarouselFooter,
    TeachingPopoverCarouselNav,
    TeachingPopoverCarouselNavButton,
    TeachingPopoverFooter,
    TeachingPopoverHeader,
    TeachingPopoverSurface,
    TeachingPopoverTitle,
    TeachingPopoverTrigger,
    webLightTheme,
} from "@fluentui/react-components";
import type { PositioningProps } from "@fluentui/react-components";
import { InputEventChannel } from "../../../core/inputEvent";
import { OpenState, useOpenState } from "../../../core/openState";
import { Store, useStore } from "../../../core/store";
import { InputEvents } from "./ManifestConstants";
import { SizeTracker, withSizeReporting } from "../../../core/size";

type Position = NonNullable<PositioningProps["position"]>;
type Align = NonNullable<PositioningProps["align"]>;

interface Step {
    key: string;
    title: string;
    body: string;
}

interface TeachingPopoverViewProps {
    state: OpenState;
    step: Store<string>;
    steps: Step[];
    disabled: boolean;
    triggerLabel: string;
    triggerAppearance: "secondary" | "primary" | "outline" | "subtle" | "transparent";
    headerText: string;
    title: string;
    body: string;
    primaryLabel: string;
    secondaryLabel: string;
    appearance: "brand" | undefined;
    withArrow: boolean;
    trapFocus: boolean;
    position: Position;
    align: Align;
    inline: boolean;
    previousLabel: string;
    nextLabel: string;
    initialStepText: string;
    finalStepText: string;
    onOpenChange: (open: boolean) => void;
    onStepChange: (key: string) => void;
    onPrimary: () => void;
    onSecondary: () => void;
}

const TeachingPopoverView: React.FC<TeachingPopoverViewProps> = (props) => {
    const open = useOpenState(props.state);
    const currentStep = useStore(props.step);
    const carousel = props.steps.length > 0;

    const surfaceChildren: React.ReactNode[] = [
        React.createElement(TeachingPopoverHeader, { key: "header" }, props.headerText),
    ];
    if (carousel) {
        surfaceChildren.push(
            React.createElement(
                TeachingPopoverCarousel,
                {
                    key: "carousel",
                    value: currentStep,
                    announcement: (value: string) => {
                        const index = props.steps.findIndex((s) => s.key === value);
                        return `Step ${index + 1} of ${props.steps.length}`;
                    },
                    onValueChange: (_e: unknown, data: { value?: string }) => {
                        if (data.value !== undefined) props.onStepChange(data.value);
                    },
                },
                ...props.steps.map((s) =>
                    React.createElement(
                        TeachingPopoverCarouselCard,
                        { key: s.key, value: s.key },
                        React.createElement(
                            TeachingPopoverBody,
                            null,
                            s.title ? React.createElement(TeachingPopoverTitle, null, s.title) : undefined,
                            React.createElement("div", null, s.body),
                        ),
                    ),
                ),
                React.createElement(
                    TeachingPopoverCarouselFooter,
                    {
                        next: props.nextLabel,
                        previous: props.previousLabel,
                        initialStepText: props.initialStepText,
                        finalStepText: props.finalStepText,
                    },
                    React.createElement(
                        TeachingPopoverCarouselNav,
                        null,
                        (value: string) => {
                            const index = props.steps.findIndex((s) => s.key === value);
                            return React.createElement(TeachingPopoverCarouselNavButton, {
                                "aria-label": `Step ${index + 1} of ${props.steps.length}`,
                            });
                        },
                    ),
                ),
            ),
        );
    } else {
        surfaceChildren.push(
            React.createElement(
                TeachingPopoverBody,
                { key: "body" },
                props.title ? React.createElement(TeachingPopoverTitle, null, props.title) : undefined,
                React.createElement("div", null, props.body),
            ),
        );
        if (props.primaryLabel) {
            surfaceChildren.push(
                React.createElement(TeachingPopoverFooter, {
                    key: "footer",
                    primary: { children: props.primaryLabel, onClick: props.onPrimary },
                    secondary: props.secondaryLabel ? { children: props.secondaryLabel, onClick: props.onSecondary } : undefined,
                }),
            );
        }
    }

    return React.createElement(
        FluentProvider,
        { theme: webLightTheme, style: { background: "transparent" } },
        React.createElement(
            FluentTeachingPopover,
            {
                open,
                onOpenChange: (_e: unknown, data: { open: boolean }) => props.onOpenChange(data.open),
                positioning: { position: props.position, align: props.align },
                appearance: props.appearance,
                withArrow: props.withArrow,
                trapFocus: props.trapFocus,
                inline: props.inline,
            } as React.ComponentProps<typeof FluentTeachingPopover>,
            React.createElement(
                TeachingPopoverTrigger,
                { disableButtonEnhancement: true },
                React.createElement(
                    Button,
                    { appearance: props.triggerAppearance, disabled: props.disabled },
                    props.triggerLabel,
                ),
            ),
            React.createElement(TeachingPopoverSurface, null, ...surfaceChildren),
        ),
    );
};

function toAlign(position: Position, align: string | null): Align {
    const vertical = position === "before" || position === "after";
    if (align === "start") return vertical ? "top" : "start";
    if (align === "end") return vertical ? "bottom" : "end";
    return "center";
}

function label(raw: string | null, fallback: string): string {
    return (raw ?? "").trim() || fallback;
}

export class TeachingPopover implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private context: ComponentFramework.Context<IInputs>;
    private readonly state = new OpenState();
    private readonly step = new Store<string>("");
    private firstKey = "";
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.Open]: () => this.setOpen(true),
        [InputEvents.Close]: () => this.setOpen(false),
        [InputEvents.Toggle]: () => this.setOpen(!this.state.open),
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

    // Opening always restarts the carousel at its first step.
    private applyOpen(open: boolean): boolean {
        if (!this.state.set(open)) return false;
        if (open && this.step.get() !== this.firstKey) this.step.set(this.firstKey);
        return true;
    }

    private setOpen(open: boolean): void {
        if (this.applyOpen(open)) this.notifyOutputChanged();
    }

    private openChanged = (open: boolean): void => {
        if (!this.applyOpen(open)) return;
        this.eventName = "OpenChange";
        this.eventKey = "";
        this.eventValue = String(open);
        this.notifyOutputChanged();
        this.context.events.OnOpenChange();
    };

    private stepChanged = (key: string): void => {
        if (key === this.step.get()) return;
        this.step.set(key);
        this.eventName = "StepChange";
        this.eventKey = key;
        this.eventValue = "";
        this.notifyOutputChanged();
        this.context.events.OnStepChange();
    };

    private footerPressed(which: "Primary" | "Secondary"): void {
        this.state.set(false);
        this.eventName = which;
        this.eventKey = which.toLowerCase();
        this.eventValue = "";
        this.notifyOutputChanged();
        if (which === "Primary") this.context.events.OnPrimary();
        else this.context.events.OnSecondary();
    }

    private readSteps(dataset: ComponentFramework.PropertyTypes.DataSet | undefined): Step[] {
        if (!dataset || dataset.loading) return [];
        return dataset.sortedRecordIds.map((id) => {
            const r = dataset.records[id];
            const str = (field: string): string => {
                const raw = r.getValue(field);
                return raw === null || raw === undefined ? "" : typeof raw === "string" ? raw : r.getFormattedValue(field);
            };
            const key = str("ItemKey");
            return { key: key === "" ? id : key, title: str("ItemTitle"), body: str("ItemText") };
        });
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        const steps = this.readSteps(p.Steps);
        this.firstKey = steps.length ? steps[0].key : "";
        if (!steps.some((s) => s.key === this.step.get()) && this.step.get() !== this.firstKey) {
            this.step.set(this.firstKey);
            this.notifyOutputChanged();
        }
        if (this.state.syncInput(p.Open.raw)) {
            if (this.state.open) this.step.set(this.firstKey);
            this.notifyOutputChanged();
        }
        this.channel.process(p.InputEvent.raw);

        const position = (p.Position.raw as Position | null) ?? "below";
        return withSizeReporting(this.size, React.createElement(TeachingPopoverView, {
            state: this.state,
            step: this.step,
            steps,
            disabled: context.mode.isControlDisabled,
            triggerLabel: p.TriggerLabel.raw ?? "",
            triggerAppearance: (p.TriggerAppearance.raw as TeachingPopoverViewProps["triggerAppearance"] | null) ?? "secondary",
            headerText: p.HeaderText.raw ?? "",
            title: p.Title.raw ?? "",
            body: p.Body.raw ?? "",
            primaryLabel: p.PrimaryLabel.raw ?? "",
            secondaryLabel: p.SecondaryLabel.raw ?? "",
            appearance: p.Appearance.raw === "brand" ? "brand" : undefined,
            withArrow: p.WithArrow.raw ?? true,
            trapFocus: p.TrapFocus.raw ?? true,
            position,
            align: toAlign(position, p.Align.raw),
            inline: p.Inline.raw ?? false,
            previousLabel: label(p.PreviousLabel.raw, "Previous"),
            nextLabel: label(p.NextLabel.raw, "Next"),
            initialStepText: label(p.InitialStepText.raw, "Close"),
            finalStepText: label(p.FinalStepText.raw, "Finish"),
            onOpenChange: this.openChanged,
            onStepChange: this.stepChanged,
            onPrimary: () => this.footerPressed("Primary"),
            onSecondary: () => this.footerPressed("Secondary"),
        }));
    }

    public getOutputs(): IOutputs {
        return {
            ...this.size.outputs(),
            IsOpen: this.state.open,
            CurrentStep: this.step.get(),
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
