/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    SelectedKey: ComponentFramework.PropertyTypes.StringProperty;
    Items: ComponentFramework.PropertyTypes.DataSet;
    Actions: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    SelectedKey?: string;
    ActionKey?: string;
    ActionItemKey?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
