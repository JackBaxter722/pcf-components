import * as React from "react";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { GroupedVerticalBarChart as FluentGroupedVerticalBarChart } from "@fluentui/react-charts";
import type { GroupedVerticalBarChartProps } from "@fluentui/react-charts";

export interface GroupedVerticalBarChartViewProps {
    chartProps: GroupedVerticalBarChartProps;
    remountKey: number;
}

export const GroupedVerticalBarChartView = ({
    chartProps,
    remountKey,
}: GroupedVerticalBarChartViewProps): React.ReactElement => (
    <FluentProvider theme={webLightTheme} style={{ background: "transparent", width: "100%", minWidth: 0 }}>
        <FluentGroupedVerticalBarChart key={remountKey} {...chartProps} />
    </FluentProvider>
);
