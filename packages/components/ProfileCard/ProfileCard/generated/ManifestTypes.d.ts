/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Name: ComponentFramework.PropertyTypes.StringProperty;
    Secondary: ComponentFramework.PropertyTypes.StringProperty;
    ImageUrl: ComponentFramework.PropertyTypes.StringProperty;
    Color: ComponentFramework.PropertyTypes.EnumProperty<"neutral" | "brand" | "colorful" | "dark-red" | "cranberry" | "red" | "pumpkin" | "peach" | "marigold" | "gold" | "brass" | "brown" | "forest" | "seafoam" | "dark-green" | "light-teal" | "teal" | "steel" | "blue" | "royal-blue" | "cornflower" | "navy" | "lavender" | "purple" | "grape" | "lilac" | "pink" | "magenta" | "plum" | "beige" | "mink" | "platinum" | "anchor">;
    Size: ComponentFramework.PropertyTypes.WholeNumberProperty;
    PresenceStatus: ComponentFramework.PropertyTypes.EnumProperty<"none" | "available" | "busy" | "away" | "offline" | "do-not-disturb" | "out-of-office" | "unknown" | "blocked">;
    BadgeText: ComponentFramework.PropertyTypes.StringProperty;
    BadgeColor: ComponentFramework.PropertyTypes.EnumProperty<"brand" | "informative" | "success" | "warning" | "danger" | "severe" | "important" | "subtle">;
    Clickable: ComponentFramework.PropertyTypes.TwoOptionsProperty;
    Actions: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    ActionKey?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
