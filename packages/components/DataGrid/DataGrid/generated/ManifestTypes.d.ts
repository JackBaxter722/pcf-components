/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    AriaLabel: ComponentFramework.PropertyTypes.StringProperty;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"extra-small" | "small" | "medium">;
    SelectionMode: ComponentFramework.PropertyTypes.EnumProperty<"none" | "single" | "multiselect">;
    SubtleSelection: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    SelectionAppearance: ComponentFramework.PropertyTypes.EnumProperty<"brand" | "neutral">;
    ResizableColumnsAutoFit: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    InlineRowActions: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    CompositeFocusMode: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    RowContextMenu: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ClientSideSort: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Records: ComponentFramework.PropertyTypes.DataSet;
    Columns: ComponentFramework.PropertyTypes.DataSet;
    RowActions: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    SelectedKeys?: string;
    EventName?: string;
    EventColumn?: string;
    EventRowKey?: string;
    EventValue?: string;
    ColumnWidths?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
