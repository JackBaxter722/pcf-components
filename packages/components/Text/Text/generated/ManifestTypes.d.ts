/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Content: ComponentFramework.PropertyTypes.StringProperty;
    Align: ComponentFramework.PropertyTypes.EnumProperty<"start" | "center" | "end" | "justify">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"100" | "200" | "300" | "400" | "500" | "600" | "700" | "800" | "900" | "1000">;
    Weight: ComponentFramework.PropertyTypes.EnumProperty<"regular" | "medium" | "semibold" | "bold">;
    Font: ComponentFramework.PropertyTypes.EnumProperty<"base" | "monospace" | "numeric">;
    Italic: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Underline: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Strikethrough: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Block: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Truncate: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Wrap: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
}
