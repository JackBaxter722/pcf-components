/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Subtitle: ComponentFramework.PropertyTypes.StringProperty;
    Meta: ComponentFramework.PropertyTypes.StringProperty;
    Actions: ComponentFramework.PropertyTypes.StringProperty;
    ShowBack: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    BackLabel: ComponentFramework.PropertyTypes.StringProperty;
    BadgeText: ComponentFramework.PropertyTypes.StringProperty;
    BadgeColor: ComponentFramework.PropertyTypes.EnumProperty<"brand" | "informative" | "success" | "warning" | "danger" | "severe" | "important" | "subtle">;
    ShowDivider: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
    ActionKey?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
