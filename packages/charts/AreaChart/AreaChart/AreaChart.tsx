import * as React from "react";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { AreaChart as FluentAreaChart } from "@fluentui/react-charts";
import type { AreaChartProps } from "@fluentui/react-charts";

export interface AreaChartViewProps {
    chartProps: AreaChartProps;
    remountKey: number;
}

export const AreaChartView = ({ chartProps, remountKey }: AreaChartViewProps): React.ReactElement => (
    <FluentProvider theme={webLightTheme} style={{ background: "transparent", width: "100%", minWidth: 0 }}>
        <FluentAreaChart key={remountKey} {...chartProps} />
    </FluentProvider>
);
