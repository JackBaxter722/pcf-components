/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Open: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    TriggerLabel: ComponentFramework.PropertyTypes.StringProperty;
    TriggerAppearance: ComponentFramework.PropertyTypes.EnumProperty<"secondary" | "primary" | "outline" | "subtle" | "transparent">;
    HeaderText: ComponentFramework.PropertyTypes.StringProperty;
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Body: ComponentFramework.PropertyTypes.StringProperty;
    PrimaryLabel: ComponentFramework.PropertyTypes.StringProperty;
    SecondaryLabel: ComponentFramework.PropertyTypes.StringProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"default" | "brand">;
    WithArrow: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    TrapFocus: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Position: ComponentFramework.PropertyTypes.EnumProperty<"above" | "below" | "before" | "after">;
    Align: ComponentFramework.PropertyTypes.EnumProperty<"start" | "center" | "end">;
    Inline: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    PreviousLabel: ComponentFramework.PropertyTypes.StringProperty;
    NextLabel: ComponentFramework.PropertyTypes.StringProperty;
    InitialStepText: ComponentFramework.PropertyTypes.StringProperty;
    FinalStepText: ComponentFramework.PropertyTypes.StringProperty;
    Steps: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    IsOpen?: boolean;
    CurrentStep?: string;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
