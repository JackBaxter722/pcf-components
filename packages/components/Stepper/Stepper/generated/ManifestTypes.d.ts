/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Steps: ComponentFramework.PropertyTypes.StringProperty;
    ActiveKey: ComponentFramework.PropertyTypes.StringProperty;
    ErrorKeys: ComponentFramework.PropertyTypes.StringProperty;
    Orientation: ComponentFramework.PropertyTypes.EnumProperty<"horizontal" | "vertical">;
    AllowStepClick: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
    ActiveIndex?: number;
    ClickedKey?: string;
}
