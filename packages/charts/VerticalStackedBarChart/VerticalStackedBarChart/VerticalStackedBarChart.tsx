import * as React from "react";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { VerticalStackedBarChart as FluentVerticalStackedBarChart } from "@fluentui/react-charts";
import type { VerticalStackedBarChartProps } from "@fluentui/react-charts";

export interface VerticalStackedBarChartViewProps {
    chartProps: VerticalStackedBarChartProps;
    remountKey: number;
}

export const VerticalStackedBarChartView = ({
    chartProps,
    remountKey,
}: VerticalStackedBarChartViewProps): React.ReactElement => (
    <FluentProvider theme={webLightTheme} style={{ background: "transparent", width: "100%", minWidth: 0 }}>
        <FluentVerticalStackedBarChart key={remountKey} {...chartProps} />
    </FluentProvider>
);
