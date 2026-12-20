/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Label: ComponentFramework.PropertyTypes.StringProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"secondary" | "primary" | "outline" | "subtle" | "transparent">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    OpenOnHover: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    PersistOnItemClick: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Position: ComponentFramework.PropertyTypes.EnumProperty<"above" | "below" | "before" | "after">;
    Align: ComponentFramework.PropertyTypes.EnumProperty<"start" | "center" | "end">;
    Items: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    IsOpen?: boolean;
    SelectedKey?: string;
    CheckedKeys?: string;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
