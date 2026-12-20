/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Content: ComponentFramework.PropertyTypes.StringProperty;
    AlignContent: ComponentFramework.PropertyTypes.EnumProperty<"start" | "center" | "end">;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"default" | "brand" | "strong" | "subtle">;
    Vertical: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Inset: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
    AutoWidth?: number;
    AutoHeight?: number;
}
