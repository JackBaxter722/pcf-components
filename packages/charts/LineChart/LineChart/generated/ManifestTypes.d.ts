/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Height: ComponentFramework.PropertyTypes.WholeNumberProperty;
    Width: ComponentFramework.PropertyTypes.WholeNumberProperty;
    XAxisTitle: ComponentFramework.PropertyTypes.StringProperty;
    YAxisTitle: ComponentFramework.PropertyTypes.StringProperty;
    HideLegend: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    HideTooltip: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    EnabledLegendsWrapLines: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    LegendsOverflowText: ComponentFramework.PropertyTypes.StringProperty;
    Culture: ComponentFramework.PropertyTypes.StringProperty;
    UseUTC: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    YMinValue: ComponentFramework.PropertyTypes.DecimalNumberProperty;
    YMaxValue: ComponentFramework.PropertyTypes.DecimalNumberProperty;
    XAxisTickCount: ComponentFramework.PropertyTypes.WholeNumberProperty;
    YAxisTickCount: ComponentFramework.PropertyTypes.WholeNumberProperty;
    TickFormat: ComponentFramework.PropertyTypes.StringProperty;
    YAxisTickFormat: ComponentFramework.PropertyTypes.StringProperty;
    StrokeWidth: ComponentFramework.PropertyTypes.WholeNumberProperty;
    RotateXAxisLabels: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ShowXAxisLabelsTooltip: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Curve: ComponentFramework.PropertyTypes.EnumProperty<"linear" | "natural" | "step" | "stepafter" | "stepbefore">;
    LineMode: ComponentFramework.PropertyTypes.EnumProperty<"lines" | "linesandmarkers" | "markers">;
    AllowMultipleShapes: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    EnablePerfOptimization: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    OptimizeLargeData: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Points: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    SelectedSeries?: string;
    SelectedKey?: string;
    SelectedX?: string;
    SelectedY?: number;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
