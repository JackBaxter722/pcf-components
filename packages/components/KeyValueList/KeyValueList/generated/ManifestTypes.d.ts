/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Orientation: ComponentFramework.PropertyTypes.EnumProperty<"vertical" | "horizontal">;
    ShowCopyButtons: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    CopyButtonLabel: ComponentFramework.PropertyTypes.StringProperty;
    CopiedLabel: ComponentFramework.PropertyTypes.StringProperty;
    Rows: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    CopiedKey?: string;
    CopiedValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
