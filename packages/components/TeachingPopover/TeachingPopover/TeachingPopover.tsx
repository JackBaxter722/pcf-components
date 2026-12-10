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
import { OpenState, useOpenState } from "../../../core/openState";
import { Store, useStore } from "../../../core/store";

export type Position = NonNullable<PositioningProps["position"]>;
export type Align = NonNullable<PositioningProps["align"]>;

export interface Step {
    key: string;
    title: string;
    body: string;
}

export interface TeachingPopoverViewProps {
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

export const TeachingPopoverView: React.FC<TeachingPopoverViewProps> = (props) => {
    const open = useOpenState(props.state);
    const currentStep = useStore(props.step);
    const carousel = props.steps.length > 0;
    const stepLabel = (value: string): string => `Step ${props.steps.findIndex((s) => s.key === value) + 1} of ${props.steps.length}`;

    const surfaceChildren: React.ReactNode[] = [
        <TeachingPopoverHeader key="header">{props.headerText}</TeachingPopoverHeader>,
    ];
    if (carousel) {
        surfaceChildren.push(
            <TeachingPopoverCarousel
                key="carousel"
                value={currentStep}
                announcement={stepLabel}
                onValueChange={(_e: unknown, data: { value?: string }) => {
                    if (data.value !== undefined) props.onStepChange(data.value);
                }}
            >
                {props.steps.map((s) => (
                    <TeachingPopoverCarouselCard key={s.key} value={s.key}>
                        <TeachingPopoverBody>
                            {s.title ? <TeachingPopoverTitle>{s.title}</TeachingPopoverTitle> : undefined}
                            <div>{s.body}</div>
                        </TeachingPopoverBody>
                    </TeachingPopoverCarouselCard>
                ))}
                <TeachingPopoverCarouselFooter
                    next={props.nextLabel}
                    previous={props.previousLabel}
                    initialStepText={props.initialStepText}
                    finalStepText={props.finalStepText}
                >
                    <TeachingPopoverCarouselNav>
                        {(value: string) => <TeachingPopoverCarouselNavButton aria-label={stepLabel(value)} />}
                    </TeachingPopoverCarouselNav>
                </TeachingPopoverCarouselFooter>
            </TeachingPopoverCarousel>,
        );
    } else {
        surfaceChildren.push(
            <TeachingPopoverBody key="body">
                {props.title ? <TeachingPopoverTitle>{props.title}</TeachingPopoverTitle> : undefined}
                <div>{props.body}</div>
            </TeachingPopoverBody>,
        );
        if (props.primaryLabel) {
            surfaceChildren.push(
                <TeachingPopoverFooter
                    key="footer"
                    primary={{ children: props.primaryLabel, onClick: props.onPrimary }}
                    secondary={props.secondaryLabel ? { children: props.secondaryLabel, onClick: props.onSecondary } : undefined}
                />,
            );
        }
    }

    const popoverProps = {
        open,
        onOpenChange: (_e: unknown, data: { open: boolean }) => props.onOpenChange(data.open),
        positioning: { position: props.position, align: props.align },
        appearance: props.appearance,
        withArrow: props.withArrow,
        trapFocus: props.trapFocus,
        inline: props.inline,
    } as React.ComponentProps<typeof FluentTeachingPopover>;

    return (
        <FluentProvider theme={webLightTheme} style={{ background: "transparent" }}>
            <FluentTeachingPopover {...popoverProps}>
                <TeachingPopoverTrigger disableButtonEnhancement>
                    <Button appearance={props.triggerAppearance} disabled={props.disabled}>
                        {props.triggerLabel}
                    </Button>
                </TeachingPopoverTrigger>
                <TeachingPopoverSurface>{surfaceChildren}</TeachingPopoverSurface>
            </FluentTeachingPopover>
        </FluentProvider>
    );
};
