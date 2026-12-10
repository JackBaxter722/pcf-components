// Subway-style vertical step navigator: one icon per step (status) joined by a connecting line.
// Imports only four icons so a control using it stays within the "icons" bundle tier (ADR-0003).
import * as React from "react";
import { tokens } from "@fluentui/react-components";
import {
    CheckmarkCircle20Filled,
    Circle20Regular,
    CircleHalfFill20Regular,
    ErrorCircle20Filled,
    FluentIcon,
} from "@fluentui/react-icons";
import { StepStatus } from "./forms";

export interface StepItem {
    key: string;
    title: string;
    status: StepStatus;
    detail?: string;
}

const ICONS: Record<StepStatus, FluentIcon> = {
    notStarted: Circle20Regular,
    inProgress: CircleHalfFill20Regular,
    complete: CheckmarkCircle20Filled,
    error: ErrorCircle20Filled,
};

const COLORS: Record<StepStatus, string> = {
    notStarted: tokens.colorNeutralForeground3,
    inProgress: tokens.colorBrandForeground1,
    complete: tokens.colorPaletteGreenForeground1,
    error: tokens.colorPaletteRedForeground1,
};

export const STEP_STATUS_LABEL: Record<StepStatus, string> = {
    notStarted: "Not started",
    inProgress: "In progress",
    complete: "Complete",
    error: "Needs attention",
};

export function renderStepNav(steps: StepItem[], currentKey: string | undefined, disabled: boolean, onSelect: (key: string, index: number) => void): React.ReactElement {
    return React.createElement(
        "nav",
        { "aria-label": "Steps", style: { flex: "0 0 200px", minWidth: 0 } },
        React.createElement(
            "ol",
            { style: { listStyle: "none", margin: 0, padding: 0 } },
            steps.map((step, i) => {
                const Icon = ICONS[step.status];
                const current = step.key === currentKey;
                const last = i === steps.length - 1;
                return React.createElement(
                    "li",
                    { key: step.key, style: { position: "relative", paddingBottom: last ? 0 : 16 } },
                    last
                        ? null
                        : React.createElement("div", {
                              "aria-hidden": true,
                              style: {
                                  position: "absolute",
                                  left: 9,
                                  top: 24,
                                  bottom: 2,
                                  width: 2,
                                  background: step.status === "complete" ? COLORS.complete : tokens.colorNeutralStroke2,
                              },
                          }),
                    React.createElement(
                        "button",
                        {
                            type: "button",
                            disabled,
                            "aria-current": current ? "step" : undefined,
                            "aria-label": `${step.title}: ${STEP_STATUS_LABEL[step.status]}`,
                            onClick: () => onSelect(step.key, i),
                            style: {
                                display: "flex",
                                gap: 10,
                                alignItems: "flex-start",
                                textAlign: "left",
                                background: "none",
                                border: "none",
                                padding: 0,
                                cursor: disabled ? "default" : "pointer",
                                color: "inherit",
                                font: "inherit",
                            },
                        },
                        React.createElement(Icon, { style: { color: COLORS[step.status], flex: "0 0 auto" }, "aria-hidden": true }),
                        React.createElement(
                            "span",
                            { style: { display: "flex", flexDirection: "column" } },
                            React.createElement("span", { style: { fontWeight: current ? 600 : 400 } }, step.title),
                            step.detail
                                ? React.createElement(
                                      "span",
                                      { style: { fontSize: 12, color: step.status === "error" ? COLORS.error : tokens.colorNeutralForeground3 } },
                                      step.detail,
                                  )
                                : null,
                        ),
                    ),
                );
            }),
        ),
    );
}
