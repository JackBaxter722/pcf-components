/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    SelectedDate: ComponentFramework.PropertyTypes.DateTimeProperty;
    InputEvent: ComponentFramework.PropertyTypes.StringProperty;
    Label: ComponentFramework.PropertyTypes.StringProperty;
    Hint: ComponentFramework.PropertyTypes.StringProperty;
    Required: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ValidationState: ComponentFramework.PropertyTypes.EnumProperty<"none" | "error" | "warning" | "success">;
    ValidationMessage: ComponentFramework.PropertyTypes.StringProperty;
    Orientation: ComponentFramework.PropertyTypes.EnumProperty<"vertical" | "horizontal">;
    Placeholder: ComponentFramework.PropertyTypes.StringProperty;
    MinDate: ComponentFramework.PropertyTypes.DateTimeProperty;
    MaxDate: ComponentFramework.PropertyTypes.DateTimeProperty;
    DateFormat: ComponentFramework.PropertyTypes.EnumProperty<"iso" | "day-month-year" | "month-day-year" | "locale">;
    FirstDayOfWeek: ComponentFramework.PropertyTypes.EnumProperty<"sunday" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday" | "saturday">;
    ShowWeekNumbers: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    AllowTextInput: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    ShowGoToToday: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    IsMonthPickerVisible: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    HighlightCurrentMonth: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    HighlightSelectedMonth: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    InlinePopup: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Appearance: ComponentFramework.PropertyTypes.EnumProperty<"outline" | "filled-darker" | "filled-lighter" | "underline">;
    Size: ComponentFramework.PropertyTypes.EnumProperty<"small" | "medium" | "large">;
}
export interface IOutputs {
    SelectedDate?: Date;
    SelectedDateText?: string;
    IsOpen?: boolean;
    ValidationError?: string;
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
