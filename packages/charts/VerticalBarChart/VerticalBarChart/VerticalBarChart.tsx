import * as React from "react";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { VerticalBarChart as FluentVerticalBarChart } from "@fluentui/react-charts";
import type { VerticalBarChartProps } from "@fluentui/react-charts";

export interface VerticalBarChartViewProps {
    chartProps: VerticalBarChartProps;
    remountKey: number;
}

export const VerticalBarChartView = ({ chartProps, remountKey }: VerticalBarChartViewProps): React.ReactElement => (
    <FluentProvider theme={webLightTheme} style={{ background: "transparent", width: "100%", minWidth: 0 }}>
        <FluentVerticalBarChart key={remountKey} {...chartProps} />
    </FluentProvider>
);
