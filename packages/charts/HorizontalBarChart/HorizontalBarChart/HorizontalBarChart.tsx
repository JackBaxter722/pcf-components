import * as React from "react";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { HorizontalBarChart as FluentHorizontalBarChart } from "@fluentui/react-charts";
import type { HorizontalBarChartProps } from "@fluentui/react-charts";

export interface HorizontalBarChartViewProps {
    chartProps: HorizontalBarChartProps;
    remountKey: number;
}

export const HorizontalBarChartView = ({
    chartProps,
    remountKey,
}: HorizontalBarChartViewProps): React.ReactElement => (
    <FluentProvider theme={webLightTheme} style={{ background: "transparent", width: "100%", minWidth: 0 }}>
        <FluentHorizontalBarChart key={remountKey} {...chartProps} />
    </FluentProvider>
);
