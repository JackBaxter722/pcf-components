/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    NewComment: ComponentFramework.PropertyTypes.StringProperty;
    Placeholder: ComponentFramework.PropertyTypes.StringProperty;
    SubmitLabel: ComponentFramework.PropertyTypes.StringProperty;
    SubmitDisabled: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ShowComposer: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Comments: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    NewComment?: string;
    SubmittedComment?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
