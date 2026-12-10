/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Records: ComponentFramework.PropertyTypes.DataSet;
    Columns: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    EventName?: string;
    EventColumn?: string;
    EventRowKey?: string;
}
