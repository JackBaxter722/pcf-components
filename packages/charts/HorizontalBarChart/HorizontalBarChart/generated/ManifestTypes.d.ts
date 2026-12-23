/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Width: ComponentFramework.PropertyTypes.WholeNumberProperty;
    Variant: ComponentFramework.PropertyTypes.EnumProperty<"partToWhole" | "absoluteScale">;
    BarHeight: ComponentFramework.PropertyTypes.WholeNumberProperty;
    HideLabels: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    HideTooltip: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ShowLegendForSinglePointBar: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Culture: ComponentFramework.PropertyTypes.StringProperty;
    Items: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    SelectedKey?: string;
    SelectedCategory?: string;
    SelectedSeries?: string;
    SelectedValue?: number;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
