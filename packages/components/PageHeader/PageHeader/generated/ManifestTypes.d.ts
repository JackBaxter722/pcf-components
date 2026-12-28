/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Subtitle: ComponentFramework.PropertyTypes.StringProperty;
    ShowBack: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    BackLabel: ComponentFramework.PropertyTypes.StringProperty;
    BadgeText: ComponentFramework.PropertyTypes.StringProperty;
    BadgeColor: ComponentFramework.PropertyTypes.EnumProperty<"brand" | "informative" | "success" | "warning" | "danger" | "severe" | "important" | "subtle">;
    BadgeAppearance: ComponentFramework.PropertyTypes.EnumProperty<"filled" | "ghost" | "outline" | "tint">;
    BadgeShape: ComponentFramework.PropertyTypes.EnumProperty<"circular" | "rounded" | "square">;
    BadgeSize: ComponentFramework.PropertyTypes.EnumProperty<"tiny" | "extra-small" | "small" | "medium" | "large" | "extra-large">;
    ShowDivider: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Meta: ComponentFramework.PropertyTypes.DataSet;
    Actions: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    ActionKey?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
