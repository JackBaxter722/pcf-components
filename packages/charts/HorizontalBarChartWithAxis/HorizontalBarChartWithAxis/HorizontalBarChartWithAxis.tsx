import * as React from "react";
import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { HorizontalBarChartWithAxis as FluentHorizontalBarChartWithAxis } from "@fluentui/react-charts";
import type { HorizontalBarChartWithAxisProps } from "@fluentui/react-charts";

export interface HorizontalBarChartWithAxisViewProps {
    chartProps: HorizontalBarChartWithAxisProps;
    remountKey: number;
}

export const HorizontalBarChartWithAxisView = ({
    chartProps,
    remountKey,
}: HorizontalBarChartWithAxisViewProps): React.ReactElement => (
    <FluentProvider theme={webLightTheme} style={{ background: "transparent", width: "100%", minWidth: 0 }}>
        <FluentHorizontalBarChartWithAxis key={remountKey} {...chartProps} />
    </FluentProvider>
);
