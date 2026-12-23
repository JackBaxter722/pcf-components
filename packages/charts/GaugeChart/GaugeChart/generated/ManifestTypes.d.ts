/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Height: ComponentFramework.PropertyTypes.WholeNumberProperty;
    Width: ComponentFramework.PropertyTypes.WholeNumberProperty;
    ChartValue: ComponentFramework.PropertyTypes.DecimalNumberProperty;
    MinValue: ComponentFramework.PropertyTypes.DecimalNumberProperty;
    MaxValue: ComponentFramework.PropertyTypes.DecimalNumberProperty;
    Sublabel: ComponentFramework.PropertyTypes.StringProperty;
    HideMinMax: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ChartValueFormat: ComponentFramework.PropertyTypes.EnumProperty<"percentage" | "fraction">;
    HideLegend: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    HideTooltip: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Culture: ComponentFramework.PropertyTypes.StringProperty;
    Variant: ComponentFramework.PropertyTypes.EnumProperty<"singleSegment" | "multipleSegments">;
    EnableGradient: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    RoundCorners: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Segments: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    AutoWidth?: number;
    AutoHeight?: number;
}
