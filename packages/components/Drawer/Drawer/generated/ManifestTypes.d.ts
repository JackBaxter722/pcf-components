/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Open: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Position: ComponentFramework.PropertyTypes.EnumProperty<"start" | "end">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large" | "full">;
    CustomSize: ComponentFramework.PropertyTypes.WholeNumberProperty;
    Separator: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ShowCloseButton: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    CloseLabel: ComponentFramework.PropertyTypes.StringProperty;
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Body: ComponentFramework.PropertyTypes.StringProperty;
    UnmountOnClose: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Items: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    IsOpen?: boolean;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
