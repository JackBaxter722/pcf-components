/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Title: ComponentFramework.PropertyTypes.StringProperty;
    ShowMenuButton: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ShowSearch: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    SearchValue: ComponentFramework.PropertyTypes.StringProperty;
    SearchPlaceholder: ComponentFramework.PropertyTypes.StringProperty;
    ShowNotifications: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    NotificationCount: ComponentFramework.PropertyTypes.WholeNumberProperty;
    ShowUser: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    UserDisplayName: ComponentFramework.PropertyTypes.StringProperty;
}
export interface IOutputs {
    SearchValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
