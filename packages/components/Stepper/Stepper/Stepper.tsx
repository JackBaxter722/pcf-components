import * as React from "react";
import { typographyStyles } from "@fluentui/react-components";
import { resolveIcon } from "../../../core/icons";

const CheckmarkIcon = resolveIcon("Checkmark") as React.ComponentType<React.SVGAttributes<SVGElement>>;
const WarningIcon = resolveIcon("Warning") as React.ComponentType<React.SVGAttributes<SVGElement>>;

export interface StepItem {
    key: string;
    label: string;
    description?: string;
}

export type StepStatus = "completed" | "current" | "upcoming" | "error";

export interface ResolvedStep extends StepItem {
    index: number;
    status: StepStatus;
}

export function resolveSteps(steps: StepItem[], activeKey: string | null, errorKeys: string[]): ResolvedStep[] {
    const activeIndex = activeKey ? steps.findIndex((s) => s.key === activeKey) : -1;
    const effectiveActiveIndex = activeIndex === -1 ? 0 : activeIndex;
    return steps.map((s, index) => {
        const base: StepStatus = index < effectiveActiveIndex ? "completed" : index === effectiveActiveIndex ? "current" : "upcoming";
        const status: StepStatus = base !== "upcoming" && errorKeys.includes(s.key) ? "error" : base;
        return { ...s, index, status };
    });
}

const INDICATOR_COLORS: Record<StepStatus, string> = {
    completed: "var(--colorBrandBackground, #0f6cbd)",
    current: "var(--colorBrandBackground, #0f6cbd)",
    upcoming: "var(--colorNeutralBackground5, #e0e0e0)",
    error: "var(--colorPaletteRedBackground3, #c4314b)",
};

function Indicator({ step }: { step: ResolvedStep }): React.ReactElement {
    const isLight = step.status === "upcoming";
    const style: React.CSSProperties = {
        width: 24,
        height: 24,
        borderRadius: "50%",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
        background: INDICATOR_COLORS[step.status],
        color: isLight ? "var(--colorNeutralForeground1, #242424)" : "white",
        ...typographyStyles.caption1Strong,
    };
    if (step.status === "completed") return <div style={style}><CheckmarkIcon style={{ width: 14, height: 14 }} /></div>;
    if (step.status === "error") return <div style={style}><WarningIcon style={{ width: 14, height: 14 }} /></div>;
    return <div style={style}>{step.index + 1}</div>;
}

export interface StepperViewProps {
    steps: ResolvedStep[];
    orientation: "horizontal" | "vertical";
    allowStepClick: boolean;
    onStepClick: (key: string) => void;
}

export const StepperView = ({ steps, orientation, allowStepClick, onStepClick }: StepperViewProps): React.ReactElement => {
    const vertical = orientation === "vertical";
    return (
        <div style={{ display: "flex", flexDirection: vertical ? "column" : "row", gap: vertical ? 0 : 8, width: "100%" }}>
            {steps.map((step, i) => {
                const clickable = allowStepClick && step.status === "completed";
                return (
                    <div
                        key={step.key}
                        style={{
                            display: "flex",
                            flexDirection: vertical ? "row" : "column",
                            alignItems: vertical ? "flex-start" : "center",
                            flex: vertical ? "none" : 1,
                            gap: vertical ? 12 : 4,
                        }}
                    >
                        <div style={{ display: "flex", flexDirection: vertical ? "column" : "row", alignItems: "center", flex: vertical ? "none" : 1, width: vertical ? "auto" : "100%" }}>
                            <button
                                type="button"
                                onClick={() => clickable && onStepClick(step.key)}
                                disabled={!clickable}
                                aria-current={step.status === "current" ? "step" : undefined}
                                style={{
                                    all: "unset",
                                    cursor: clickable ? "pointer" : "default",
                                    display: "flex",
                                }}
                            >
                                <Indicator step={step} />
                            </button>
                            {i < steps.length - 1 ? (
                                <div
                                    style={{
                                        background: step.status === "completed" ? "var(--colorBrandBackground, #0f6cbd)" : "var(--colorNeutralBackground5, #e0e0e0)",
                                        ...(vertical ? { width: 2, minHeight: 24, margin: "4px 0 4px 11px" } : { height: 2, flex: 1 }),
                                    }}
                                />
                            ) : null}
                        </div>
                        <div style={{ textAlign: vertical ? "left" : "center", paddingBottom: vertical ? 16 : 0 }}>
                            <div style={{ ...typographyStyles.body1Strong }}>{step.label}</div>
                            {step.description ? (
                                <div style={{ ...typographyStyles.caption1, opacity: 0.75 }}>{step.description}</div>
                            ) : null}
                        </div>
                    </div>
                );
            })}
        </div>
    );
};
