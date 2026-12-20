import * as React from "react";
import { Divider as FluentDivider, DividerProps } from "@fluentui/react-components";

export interface DividerViewProps {
    content: string | undefined;
    alignContent: DividerProps["alignContent"];
    appearance: DividerProps["appearance"];
    vertical: boolean;
    inset: boolean;
}

export const DividerView = ({
    content,
    alignContent,
    appearance,
    vertical,
    inset,
}: DividerViewProps): React.ReactElement => (
    <FluentDivider alignContent={alignContent} appearance={appearance} vertical={vertical} inset={inset}>
        {content}
    </FluentDivider>
);
