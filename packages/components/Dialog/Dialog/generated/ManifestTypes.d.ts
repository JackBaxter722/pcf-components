/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Open: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ModalType: ComponentFramework.PropertyTypes.EnumProperty<"modal" | "non-modal" | "alert">;
    Title: ComponentFramework.PropertyTypes.StringProperty;
    Body: ComponentFramework.PropertyTypes.StringProperty;
    ConfirmLabel: ComponentFramework.PropertyTypes.StringProperty;
    ShowCancel: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    CancelLabel: ComponentFramework.PropertyTypes.StringProperty;
    ConfirmAppearance: ComponentFramework.PropertyTypes.EnumProperty<"secondary" | "primary" | "outline" | "subtle" | "transparent">;
    FluidActions: ComponentFramework.PropertyTypes.TwoOptionsProperty;
}
export interface IOutputs {
    IsOpen?: boolean;
    EventName?: string;
    EventKey?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
