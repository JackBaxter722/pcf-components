/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Content: ComponentFramework.PropertyTypes.StringProperty;
    Href: ComponentFramework.PropertyTypes.StringProperty;
    Target: ComponentFramework.PropertyTypes.StringProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"default" | "subtle">;
    Inline: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Disabled: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    DisabledFocusable: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
}
