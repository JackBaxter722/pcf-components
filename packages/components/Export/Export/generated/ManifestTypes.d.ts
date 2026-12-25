/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Format: ComponentFramework.PropertyTypes.EnumProperty<"xlsx" | "docx" | "pdf" | "pptx">;
    FileName: ComponentFramework.PropertyTypes.StringProperty;
    Title: ComponentFramework.PropertyTypes.StringProperty;
    RowsPerSlide: ComponentFramework.PropertyTypes.WholeNumberProperty;
    ShowButton: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Label: ComponentFramework.PropertyTypes.StringProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"secondary" | "primary" | "outline" | "subtle" | "transparent">;
    Disabled: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Records: ComponentFramework.PropertyTypes.DataSet;
    Columns: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    EventName?: string;
    ErrorMessage?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
