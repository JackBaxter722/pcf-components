/*
*This is auto generated from the ControlManifest.Input.xml file
*/

// Define IInputs and IOutputs Type. They should match with ControlManifest.
export interface IInputs {
    Layout: ComponentFramework.PropertyTypes.EnumProperty<"spread" | "stack" | "pie">;
    Size: ComponentFramework.PropertyTypes.WholeNumberProperty;
    MaxInlineItems: ComponentFramework.PropertyTypes.WholeNumberProperty;
    OverflowIndicator: ComponentFramework.PropertyTypes.EnumProperty<"auto" | "count" | "icon">;
    Color: ComponentFramework.PropertyTypes.EnumProperty<"neutral" | "brand" | "colorful" | "dark-red" | "cranberry" | "red" | "pumpkin" | "peach" | "marigold" | "gold" | "brass" | "brown" | "forest" | "seafoam" | "dark-green" | "light-teal" | "teal" | "steel" | "blue" | "royal-blue" | "cornflower" | "navy" | "lavender" | "purple" | "grape" | "lilac" | "pink" | "magenta" | "plum" | "beige" | "mink" | "platinum" | "anchor">;
    People: ComponentFramework.PropertyTypes.DataSet;
}
export interface IOutputs {
    EventName?: string;
    EventKey?: string;
    EventValue?: string;
    AutoWidth?: number;
    AutoHeight?: number;
}
