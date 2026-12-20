/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Position: ComponentFramework.PropertyTypes.EnumProperty<"top-end" | "top-start" | "bottom-end" | "bottom-start" | "top" | "bottom">;
    OffsetHorizontal: ComponentFramework.PropertyTypes.WholeNumberProperty;
    OffsetVertical: ComponentFramework.PropertyTypes.WholeNumberProperty;
    Limit: ComponentFramework.PropertyTypes.WholeNumberProperty;
    DefaultTimeout: ComponentFramework.PropertyTypes.WholeNumberProperty;
    PauseOnHover: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    PauseOnWindowBlur: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Politeness: ComponentFramework.PropertyTypes.EnumProperty<"auto" | "polite" | "assertive">;
    Inline: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"none" | "inverted" | "brand">;
    ShowDismiss: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    DismissLabel: ComponentFramework.PropertyTypes.StringProperty;
}
export interface IOutputs {
    LastToastId?: string;
    ToastCount?: number;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
