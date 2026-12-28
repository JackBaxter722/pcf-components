/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"filled" | "filled-alternative" | "outline" | "subtle">;
    Orientation: ComponentFramework.PropertyTypes.EnumProperty<"vertical" | "horizontal">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    IconName: ComponentFramework.PropertyTypes.StringProperty;
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Subtitle: ComponentFramework.PropertyTypes.StringProperty;
    Body: ComponentFramework.PropertyTypes.StringProperty;
    BadgeText: ComponentFramework.PropertyTypes.StringProperty;
    BadgeColor: ComponentFramework.PropertyTypes.EnumProperty<"brand" | "informative" | "success" | "warning" | "danger" | "severe" | "important" | "subtle">;
    PrimaryActionLabel: ComponentFramework.PropertyTypes.StringProperty;
    PrimaryActionDisabled: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    SecondaryActionLabel: ComponentFramework.PropertyTypes.StringProperty;
    SecondaryActionDisabled: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    FocusMode: ComponentFramework.PropertyTypes.EnumProperty<"off" | "no-tab" | "tab-exit" | "tab-only">;
    Clickable: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
    AutoWidth?: number;
    AutoHeight?: number;
}
