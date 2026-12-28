/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    FocusMode: ComponentFramework.PropertyTypes.EnumProperty<"tab" | "arrow">;
    MaxDisplayedItems: ComponentFramework.PropertyTypes.WholeNumberProperty;
    OverflowIndex: ComponentFramework.PropertyTypes.WholeNumberProperty;
    Items: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    SelectedKey?: string;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
