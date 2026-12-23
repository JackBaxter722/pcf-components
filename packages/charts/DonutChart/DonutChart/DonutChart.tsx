import * as React from "react";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { DonutChart as FluentDonutChart } from "@fluentui/react-charts";
import type { DonutChartProps } from "@fluentui/react-charts";

export interface DonutChartViewProps {
    chartProps: DonutChartProps;
    remountKey: number;
}

export const DonutChartView = ({ chartProps, remountKey }: DonutChartViewProps): React.ReactElement => (
    <FluentProvider theme={webLightTheme} style={{ background: "transparent", width: "100%", minWidth: 0 }}>
        <FluentDonutChart key={remountKey} {...chartProps} />
    </FluentProvider>
);
