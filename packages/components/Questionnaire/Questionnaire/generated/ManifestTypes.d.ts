/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Definition: ComponentFramework.PropertyTypes.StringProperty;
    Answers: ComponentFramework.PropertyTypes.StringProperty;
    Attachments: ComponentFramework.PropertyTypes.StringProperty;
    Layout: ComponentFramework.PropertyTypes.EnumProperty<"all" | "paged">;
    Columns: ComponentFramework.PropertyTypes.EnumProperty<"1" | "2" | "3">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
    ShowProgress: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ProgressBarShape: ComponentFramework.PropertyTypes.EnumProperty<"rounded" | "square">;
    ShowStepNav: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ShowQuestionNumbers: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ReadOnly: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ShowSubmit: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    SubmitLabel: ComponentFramework.PropertyTypes.StringProperty;
    NextLabel: ComponentFramework.PropertyTypes.StringProperty;
    BackLabel: ComponentFramework.PropertyTypes.StringProperty;
}
export interface IOutputs {
    Answers?: string;
    IsComplete?: boolean;
    Progress?: number;
    CurrentPage?: number;
    Errors?: string;
    Steps?: string;
    UploadKey?: string;
    UploadFileName?: string;
    UploadFileType?: string;
    UploadFileData?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
