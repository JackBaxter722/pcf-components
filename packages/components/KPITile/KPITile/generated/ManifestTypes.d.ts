/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    IconName: ComponentFramework.PropertyTypes.StringProperty;
    Label: ComponentFramework.PropertyTypes.StringProperty;
    Value: ComponentFramework.PropertyTypes.StringProperty;
    Description: ComponentFramework.PropertyTypes.StringProperty;
    TrendValue: ComponentFramework.PropertyTypes.StringProperty;
    TrendDirection: ComponentFramework.PropertyTypes.EnumProperty<"up" | "down" | "flat">;
    TrendSentiment: ComponentFramework.PropertyTypes.EnumProperty<"positive" | "negative" | "neutral">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    Clickable: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
    AutoWidth?: number;
    AutoHeight?: number;
}
