/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    DefaultOpen: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    SelectedKey: ComponentFramework.PropertyTypes.StringProperty;
    Density: ComponentFramework.PropertyTypes.EnumProperty<"medium" | "small">;
    Multiple: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    HamburgerLabel: ComponentFramework.PropertyTypes.StringProperty;
    Items: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    SelectedKey?: string;
    IsOpen?: boolean;
    ExpandedKeys?: string;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
