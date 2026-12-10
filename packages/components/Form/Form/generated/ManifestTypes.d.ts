/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Definition: ComponentFramework.PropertyTypes.StringProperty;
    Values: ComponentFramework.PropertyTypes.StringProperty;
    Columns: ComponentFramework.PropertyTypes.EnumProperty<"1" | "2" | "3">;
    MinColumnWidth: ComponentFramework.PropertyTypes.WholeNumberProperty;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    LabelOrientation: ComponentFramework.PropertyTypes.EnumProperty<"vertical" | "horizontal">;
    ValidateOn: ComponentFramework.PropertyTypes.EnumProperty<"change" | "blur" | "submit">;
    ReadOnly: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ShowSubmit: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    SubmitLabel: ComponentFramework.PropertyTypes.StringProperty;
    ShowReset: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ResetLabel: ComponentFramework.PropertyTypes.StringProperty;
}
export interface IOutputs {
    Values?: string;
    IsValid?: boolean;
    Errors?: string;
    ChangedField?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
