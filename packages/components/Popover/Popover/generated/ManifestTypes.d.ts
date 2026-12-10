/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Open: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    TriggerLabel: ComponentFramework.PropertyTypes.StringProperty;
    TriggerAppearance: ComponentFramework.PropertyTypes.EnumProperty<"secondary" | "primary" | "outline" | "subtle" | "transparent">;
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Body: ComponentFramework.PropertyTypes.StringProperty;
    Position: ComponentFramework.PropertyTypes.EnumProperty<"above" | "below" | "before" | "after">;
    Align: ComponentFramework.PropertyTypes.EnumProperty<"start" | "center" | "end">;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"default" | "brand" | "inverted">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    WithArrow: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    TrapFocus: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Inline: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    OpenOnHover: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    CloseOnScroll: ComponentFramework.PropertyTypes.TwoOptionsProperty;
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
