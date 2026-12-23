/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Height: ComponentFramework.PropertyTypes.WholeNumberProperty;
    Width: ComponentFramework.PropertyTypes.WholeNumberProperty;
    InnerRadius: ComponentFramework.PropertyTypes.WholeNumberProperty;
    ValueInsideDonut: ComponentFramework.PropertyTypes.StringProperty;
    ShowLabelsInPercent: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    HideLabels: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    HideLegend: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    HideTooltip: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Culture: ComponentFramework.PropertyTypes.StringProperty;
    RoundCorners: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Order: ComponentFramework.PropertyTypes.EnumProperty<"default" | "sorted">;
    Arcs: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    SelectedKey?: string;
    SelectedLegend?: string;
    SelectedValue?: number;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
