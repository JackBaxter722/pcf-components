/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Visible: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Intent: ComponentFramework.PropertyTypes.EnumProperty<"info" | "success" | "warning" | "error">;
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Text: ComponentFramework.PropertyTypes.StringProperty;
    ActionLabel: ComponentFramework.PropertyTypes.StringProperty;
    Href: ComponentFramework.PropertyTypes.StringProperty;
    Dismissible: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    DismissLabel: ComponentFramework.PropertyTypes.StringProperty;
    Layout: ComponentFramework.PropertyTypes.EnumProperty<"auto" | "multiline" | "singleline">;
    Shape: ComponentFramework.PropertyTypes.EnumProperty<"rounded" | "square">;
    Politeness: ComponentFramework.PropertyTypes.EnumProperty<"auto" | "polite" | "assertive">;
}
export interface IOutputs {
    IsVisible?: boolean;
    EventName?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
