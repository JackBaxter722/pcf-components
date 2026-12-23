import * as React from "react";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { GaugeChart as FluentGaugeChart } from "@fluentui/react-charts";
import type { GaugeChartProps } from "@fluentui/react-charts";

export interface GaugeChartViewProps {
    chartProps: GaugeChartProps;
    remountKey: number;
}

export const GaugeChartView = ({ chartProps, remountKey }: GaugeChartViewProps): React.ReactElement => (
    <FluentProvider theme={webLightTheme} style={{ background: "transparent", width: "100%", minWidth: 0 }}>
        <FluentGaugeChart key={remountKey} {...chartProps} />
    </FluentProvider>
);
