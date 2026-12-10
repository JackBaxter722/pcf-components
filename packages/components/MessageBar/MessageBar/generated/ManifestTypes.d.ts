/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Layout: ComponentFramework.PropertyTypes.EnumProperty<"auto" | "multiline" | "singleline">;
    Shape: ComponentFramework.PropertyTypes.EnumProperty<"rounded" | "square">;
    Politeness: ComponentFramework.PropertyTypes.EnumProperty<"auto" | "polite" | "assertive">;
    Animate: ComponentFramework.PropertyTypes.EnumProperty<"exit-only" | "both">;
    DismissLabel: ComponentFramework.PropertyTypes.StringProperty;
    Messages: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    DismissedKeys?: string;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
