import * as React from "react";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { LineChart as FluentLineChart } from "@fluentui/react-charts";
import type { LineChartProps } from "@fluentui/react-charts";

export interface LineChartViewProps {
    chartProps: LineChartProps;
    remountKey: number;
}

export const LineChartView = ({ chartProps, remountKey }: LineChartViewProps): React.ReactElement => (
    <FluentProvider theme={webLightTheme} style={{ background: "transparent", width: "100%", minWidth: 0 }}>
        <FluentLineChart key={remountKey} {...chartProps} />
    </FluentProvider>
);
