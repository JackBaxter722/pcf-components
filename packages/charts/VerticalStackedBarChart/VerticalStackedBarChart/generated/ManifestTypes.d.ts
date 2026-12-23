/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Height: ComponentFramework.PropertyTypes.WholeNumberProperty;
    Width: ComponentFramework.PropertyTypes.WholeNumberProperty;
    YAxisTitle: ComponentFramework.PropertyTypes.StringProperty;
    HideLegend: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    HideTooltip: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    HideLabels: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Culture: ComponentFramework.PropertyTypes.StringProperty;
    YMinValue: ComponentFramework.PropertyTypes.DecimalNumberProperty;
    YMaxValue: ComponentFramework.PropertyTypes.DecimalNumberProperty;
    YAxisTickFormat: ComponentFramework.PropertyTypes.StringProperty;
    RotateXAxisLabels: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ShowXAxisLabelsTooltip: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    EnableGradient: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    RoundCorners: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    IsCalloutForStack: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    BarCornerRadius: ComponentFramework.PropertyTypes.WholeNumberProperty;
    BarGapMax: ComponentFramework.PropertyTypes.WholeNumberProperty;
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
