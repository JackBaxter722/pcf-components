// Registry of screenshot fixtures: one entry per control, giving its class plus a representative
// set of mock `context.parameters`/dataset values picked to look good in a static screenshot.
// Mock data is adapted from each control's own __tests__ "renders ..." happy-path case.
import { mockDataset } from "./mockContext";

import { AppHeader as AppHeaderCtrl } from "../../packages/components/AppHeader/AppHeader/index";
import { AvatarGroup as AvatarGroupCtrl } from "../../packages/components/AvatarGroup/AvatarGroup/index";
import { Badge as BadgeCtrl } from "../../packages/components/Badge/Badge/index";
import { Breadcrumb as BreadcrumbCtrl } from "../../packages/components/Breadcrumb/Breadcrumb/index";
import { Button as ButtonCtrl } from "../../packages/components/Button/Button/index";
import { CardTile as CardTileCtrl } from "../../packages/components/CardTile/CardTile/index";
import { Checkbox as CheckboxCtrl } from "../../packages/components/Checkbox/Checkbox/index";
import { Combobox as ComboboxCtrl } from "../../packages/components/Combobox/Combobox/index";
import { DataGrid as DataGridCtrl } from "../../packages/components/DataGrid/DataGrid/index";
import { Dialog as DialogCtrl } from "../../packages/components/Dialog/Dialog/index";
import { Divider as DividerCtrl } from "../../packages/components/Divider/Divider/index";
import { Export as ExportCtrl } from "../../packages/components/Export/Export/index";
import { Drawer as DrawerCtrl } from "../../packages/components/Drawer/Drawer/index";
import { Dropdown as DropdownCtrl } from "../../packages/components/Dropdown/Dropdown/index";
import { EmptyState as EmptyStateCtrl } from "../../packages/components/EmptyState/EmptyState/index";
import { Form as FormCtrl } from "../../packages/components/Form/Form/index";
import { Input as InputCtrl } from "../../packages/components/Input/Input/index";
import { KPITile as KPITileCtrl } from "../../packages/components/KPITile/KPITile/index";
import { Menu as MenuCtrl } from "../../packages/components/Menu/Menu/index";
import { MessageBar as MessageBarCtrl } from "../../packages/components/MessageBar/MessageBar/index";
import { Nav as NavCtrl } from "../../packages/components/Nav/Nav/index";
import { PageHeader as PageHeaderCtrl } from "../../packages/components/PageHeader/PageHeader/index";
import { PeoplePicker as PeoplePickerCtrl } from "../../packages/components/PeoplePicker/PeoplePicker/index";
import { Popover as PopoverCtrl } from "../../packages/components/Popover/Popover/index";
import { RadioGroup as RadioGroupCtrl } from "../../packages/components/RadioGroup/RadioGroup/index";
import { Questionnaire as QuestionnaireCtrl } from "../../packages/components/Questionnaire/Questionnaire/index";
import { SectionHeader as SectionHeaderCtrl } from "../../packages/components/SectionHeader/SectionHeader/index";
import { Stepper as StepperCtrl } from "../../packages/components/Stepper/Stepper/index";
import { Switch as SwitchCtrl } from "../../packages/components/Switch/Switch/index";
import { TeachingPopover as TeachingPopoverCtrl } from "../../packages/components/TeachingPopover/TeachingPopover/index";
import { Textarea as TextareaCtrl } from "../../packages/components/Textarea/Textarea/index";
import { Toast as ToastCtrl } from "../../packages/components/Toast/Toast/index";
import { Toolbar as ToolbarCtrl } from "../../packages/components/Toolbar/Toolbar/index";
import { Tree as TreeCtrl } from "../../packages/components/Tree/Tree/index";

import { AreaChart as AreaChartCtrl } from "../../packages/charts/AreaChart/AreaChart/index";
import { DonutChart as DonutChartCtrl } from "../../packages/charts/DonutChart/DonutChart/index";
import { GaugeChart as GaugeChartCtrl } from "../../packages/charts/GaugeChart/GaugeChart/index";
import { GroupedVerticalBarChart as GroupedVerticalBarChartCtrl } from "../../packages/charts/GroupedVerticalBarChart/GroupedVerticalBarChart/index";
import { HorizontalBarChart as HorizontalBarChartCtrl } from "../../packages/charts/HorizontalBarChart/HorizontalBarChart/index";
import { HorizontalBarChartWithAxis as HorizontalBarChartWithAxisCtrl } from "../../packages/charts/HorizontalBarChartWithAxis/HorizontalBarChartWithAxis/index";
import { LineChart as LineChartCtrl } from "../../packages/charts/LineChart/LineChart/index";
import { VerticalBarChart as VerticalBarChartCtrl } from "../../packages/charts/VerticalBarChart/VerticalBarChart/index";
import { VerticalStackedBarChart as VerticalStackedBarChartCtrl } from "../../packages/charts/VerticalStackedBarChart/VerticalStackedBarChart/index";

import { DatePicker as DatePickerCtrl } from "../../packages/compat-components/DatePicker/DatePicker/index";

export interface Fixture {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    Ctrl: new () => ComponentFramework.ReactControl<any, any>;
    parameters: Record<string, unknown>;
    disabled?: boolean;
    // Fixed pixel size for the harness container, since most controls fill 100% of their parent.
    width?: number;
    height?: number;
}

export const fixtures: Record<string, Fixture> = {
    AppHeader: {
        Ctrl: AppHeaderCtrl,
        parameters: {
            Title: "Plant Ops",
            ShowMenuButton: true,
            ShowSearch: true,
            SearchValue: "",
            SearchPlaceholder: "Search",
            ShowNotifications: true,
            NotificationCount: 3,
            ShowUser: true,
            UserDisplayName: "Ana Ruiz",
        },
        width: 700,
    },

    AvatarGroup: {
        Ctrl: AvatarGroupCtrl,
        parameters: {
            People: mockDataset([
                { id: "1", ItemKey: "p1", ItemText: "Ana Ruiz", ItemSecondaryText: "Lead inspector", ItemColor: "teal" },
                { id: "2", ItemKey: "p2", ItemText: "Ben Okafor", ItemColor: "royal-blue" },
                { id: "3", ItemKey: "p3", ItemText: "Chen Wei", ItemColor: "forest" },
                { id: "4", ItemKey: "p4", ItemText: "Dee Park", ItemColor: "pumpkin" },
            ]),
        },
        width: 200,
    },

    Badge: {
        Ctrl: BadgeCtrl,
        parameters: { Content: "New", Appearance: "filled", Color: "brand", Shape: "circular", Size: "medium" },
        width: 80,
        height: 32,
    },

    Breadcrumb: {
        Ctrl: BreadcrumbCtrl,
        parameters: {
            Items: mockDataset([
                { id: "1", ItemKey: "plant", ItemText: "Plant" },
                { id: "2", ItemKey: "area", ItemText: "Area 2" },
                { id: "3", ItemKey: "line", ItemText: "Line 4" },
                { id: "4", ItemKey: "asset", ItemText: "Pump P-101" },
            ]),
        },
        width: 420,
    },

    Button: {
        Ctrl: ButtonCtrl,
        parameters: { Label: "Save changes", Appearance: "primary", Shape: "rounded", Size: "medium" },
        width: 160,
        height: 40,
    },

    CardTile: {
        Ctrl: CardTileCtrl,
        parameters: {
            Title: "Pump Station 4",
            Subtitle: "Zone A",
            Body: "Last serviced 3 days ago",
            BadgeText: "OK",
            BadgeColor: "success",
            PrimaryActionLabel: "View",
            SecondaryActionLabel: "Dismiss",
        },
        width: 280,
    },

    Checkbox: {
        Ctrl: CheckboxCtrl,
        parameters: { Label: "Agree to terms", Checked: true },
        width: 200,
        height: 32,
    },

    Combobox: {
        Ctrl: ComboboxCtrl,
        parameters: {
            Options: mockDataset([
                { id: "1", ItemKey: "p1", ItemText: "Pump 1", ItemSecondaryText: "north hall" },
                { id: "2", ItemKey: "p2", ItemText: "Pump 2" },
                { id: "3", ItemKey: "v1", ItemText: "Valve 1" },
            ]),
            InlinePopup: true,
            DefaultSelectedKeys: "p1",
            InputEvent: "Open",
        },
        width: 260,
    },

    DataGrid: {
        Ctrl: DataGridCtrl,
        parameters: {
            Columns: mockDataset([
                { id: "name", ColDisplayName: "Asset", ColCellType: "text", ColSortable: true, ColSecondaryField: "area" },
                { id: "status", ColDisplayName: "Status", ColCellType: "badge", ColBadgeColorField: "statusColor" },
                { id: "docs", ColDisplayName: "Docs", ColCellType: "link", ColHrefField: "url" },
            ]),
            Records: mockDataset([
                { id: "r1", name: "Pump P-101", area: "Area 2", status: "Overdue", statusColor: "danger", docs: "Manual", url: "https://example.com/p101" },
                { id: "r2", name: "Valve V-7", area: "Area 1", status: "OK", statusColor: "success", docs: "Manual", url: "https://example.com/v7" },
            ]),
            RowActions: mockDataset([]),
        },
        width: 560,
    },

    Divider: {
        Ctrl: DividerCtrl,
        parameters: { Content: "OR" },
        width: 240,
    },

    Export: {
        Ctrl: ExportCtrl,
        parameters: { Format: "xlsx", Label: "Export to Excel", Appearance: "primary" },
        width: 200,
        height: 40,
    },

    Dialog: {
        Ctrl: DialogCtrl,
        parameters: {
            Open: true,
            Title: "Delete asset?",
            Body: "This cannot be undone.",
            ConfirmLabel: "Delete",
            ConfirmAppearance: "primary",
        },
    },

    Drawer: {
        Ctrl: DrawerCtrl,
        parameters: {
            Open: true,
            Title: "Asset",
            Body: "Details",
            Items: mockDataset([
                { id: "1", ItemKey: "a", ItemText: "Pump P-101", ItemSecondaryText: "Running" },
                { id: "2", ItemKey: "b", ItemText: "Valve V-7" },
            ]),
        },
        width: 360,
    },

    Dropdown: {
        Ctrl: DropdownCtrl,
        parameters: {
            Options: mockDataset([
                { id: "1", ItemKey: "ok", ItemText: "OK" },
                { id: "2", ItemKey: "warn", ItemText: "Warning", ItemSecondaryText: "needs a look" },
                { id: "3", ItemKey: "fail", ItemText: "Failed", ItemDisabled: true },
            ]),
            InlinePopup: true,
            DefaultSelectedKeys: "warn",
            InputEvent: "Open",
        },
        width: 260,
    },

    RadioGroup: {
        Ctrl: RadioGroupCtrl,
        parameters: {
            Options: mockDataset([
                { id: "1", ItemKey: "open", ItemText: "Open" },
                { id: "2", ItemKey: "defect", ItemText: "Defect" },
                { id: "3", ItemKey: "closed", ItemText: "Closed", ItemDisabled: true },
            ]),
            Label: "Status",
            DefaultSelectedKey: "defect",
        },
        width: 200,
    },

    EmptyState: {
        Ctrl: EmptyStateCtrl,
        parameters: {
            Title: "No records found",
            Description: "Try adjusting your filters.",
            IconName: "Search",
            PrimaryActionLabel: "Clear filters",
        },
        width: 320,
    },

    Form: {
        Ctrl: FormCtrl,
        parameters: {
            Definition: JSON.stringify({
                sections: [
                    {
                        title: "Pump 3",
                        fields: [
                            { key: "condition", type: "radio", label: "Condition", options: ["ok", "defect"], required: true },
                            { key: "inspector", type: "text", label: "Inspector", span: "full" },
                        ],
                    },
                ],
            }),
            Values: JSON.stringify({ condition: "ok", inspector: "Ana Ruiz" }),
        },
        width: 420,
    },

    Input: {
        Ctrl: InputCtrl,
        parameters: { Value: "Pump P-101", Placeholder: "Asset name" },
        width: 240,
        height: 40,
    },

    KPITile: {
        Ctrl: KPITileCtrl,
        parameters: {
            Label: "Open Work Orders",
            Value: "128",
            Description: "vs last week",
            TrendValue: "+12%",
            TrendDirection: "up",
            TrendSentiment: "positive",
        },
        width: 220,
    },

    Menu: {
        Ctrl: MenuCtrl,
        parameters: {
            Items: mockDataset([
                { id: "1", ItemKey: "new", ItemText: "New file", ItemIconName: "Add", ItemSecondaryText: "Ctrl+N" },
                { id: "5", ItemKey: "d1", ItemType: "divider" },
                { id: "6", ItemKey: "h1", ItemText: "View", ItemType: "header" },
                { id: "7", ItemKey: "grid", ItemText: "Gridlines", ItemType: "checkbox", ItemValue: "opts", ItemChecked: true },
                { id: "11", ItemKey: "off", ItemText: "Archive", ItemDisabled: true },
            ]),
            Label: "Actions",
            InputEvent: "Open",
        },
        width: 260,
    },

    MessageBar: {
        Ctrl: MessageBarCtrl,
        parameters: {
            Messages: mockDataset([
                { id: "1", ItemKey: "m1", ItemText: "Pump tripped", ItemTitle: "Alarm", ItemType: "error", ItemDismissible: true, ItemActionLabel: "Open" },
                { id: "2", ItemKey: "m2", ItemText: "Inspection saved", ItemType: "success" },
            ]),
        },
        width: 480,
    },

    Nav: {
        Ctrl: NavCtrl,
        parameters: {
            Items: mockDataset([
                { id: "1", ItemKey: "home", ItemText: "Home", ItemIconName: "Home" },
                { id: "2", ItemKey: "h1", ItemText: "Inspections", ItemType: "header" },
                { id: "3", ItemKey: "plant", ItemText: "Plants", ItemType: "category", ItemIconName: "Building" },
                { id: "4", ItemKey: "p1", ItemText: "Plant A", ItemParentKey: "plant", ItemType: "subitem" },
                { id: "6", ItemKey: "d1", ItemType: "divider" },
                { id: "7", ItemKey: "set", ItemText: "Settings" },
            ]),
            SelectedKey: "home",
            InputEvent: "SetExpanded:plant",
        },
        width: 220,
    },

    PageHeader: {
        Ctrl: PageHeaderCtrl,
        parameters: {
            Title: "Inspection #42",
            BadgeText: "Open",
            Meta: mockDataset([
                { id: "1", MetaLabel: "Plant", MetaValue: "North" },
                { id: "2", MetaLabel: "Area", MetaValue: "2" },
            ]),
            Actions: mockDataset([{ id: "1", ActionKey: "save", ActionLabel: "Save" }]),
        },
        width: 480,
    },

    PeoplePicker: {
        Ctrl: PeoplePickerCtrl,
        parameters: {
            People: mockDataset([
                { id: "1", ItemKey: "ada", ItemText: "Ada Lovelace", ItemSecondaryText: "Engineer" },
                { id: "2", ItemKey: "grace", ItemText: "Grace Hopper", ItemSecondaryText: "Admiral" },
                { id: "3", ItemKey: "alan", ItemText: "Alan Turing", ItemSecondaryText: "Mathematician", ItemDisabled: true },
            ]),
            Inline: true,
            DefaultSelectedKeys: "ada",
            InputEvent: "Open",
        },
        width: 280,
    },

    Popover: {
        Ctrl: PopoverCtrl,
        parameters: {
            Open: true,
            TriggerLabel: "Details",
            Title: "Pump P-101",
            Body: "Vibration high",
            Items: mockDataset([
                { id: "1", ItemKey: "ack", ItemText: "Acknowledge" },
                { id: "2", ItemKey: "esc", ItemText: "Escalate", ItemDisabled: true },
            ]),
        },
    },

    Questionnaire: {
        Ctrl: QuestionnaireCtrl,
        parameters: {
            Definition: JSON.stringify({
                sections: [
                    { title: "Safety", questions: [{ key: "guard", type: "yesno", label: "Guard fitted?", required: true }] },
                    { title: "Sign-off", questions: [{ key: "name", type: "text", label: "Name" }] },
                ],
            }),
            Answers: JSON.stringify({ guard: "yes" }),
        },
        width: 420,
    },

    SectionHeader: {
        Ctrl: SectionHeaderCtrl,
        parameters: { Title: "Findings", Count: 3, ActionLabel: "Add", Description: "Open items" },
        width: 360,
    },

    Stepper: {
        Ctrl: StepperCtrl,
        parameters: {
            Steps: mockDataset([
                { id: "details", StepKey: "details", StepLabel: "Details" },
                { id: "review", StepKey: "review", StepLabel: "Review", StepDescription: "Check your answers" },
                { id: "submit", StepKey: "submit", StepLabel: "Submit" },
            ]),
            ActiveKey: "review",
        },
        width: 420,
    },

    Switch: {
        Ctrl: SwitchCtrl,
        parameters: { Label: "Notifications", Checked: true },
        width: 200,
        height: 32,
    },

    TeachingPopover: {
        Ctrl: TeachingPopoverCtrl,
        parameters: {
            Open: true,
            TriggerLabel: "Tips",
            HeaderText: "Tips",
            Title: "Welcome",
            Body: "Start here",
            PrimaryLabel: "Learn more",
            SecondaryLabel: "Got it",
            Steps: mockDataset([]),
        },
        width: 320,
    },

    Textarea: {
        Ctrl: TextareaCtrl,
        parameters: { Value: "Pump 3 leaking at the base, needs inspection.", Label: "Notes", Rows: 3 },
        width: 320,
    },

    Toast: {
        Ctrl: ToastCtrl,
        parameters: { Position: "bottom-end", Inline: true, InputEvent: "Show:success|Saved|Inspection saved successfully|30000|demo-toast" },
        width: 320,
    },

    Toolbar: {
        Ctrl: ToolbarCtrl,
        parameters: {
            Items: mockDataset([
                { id: "1", ItemKey: "new", ItemText: "New", ItemIconName: "Add" },
                { id: "2", ItemKey: "d", ItemType: "divider" },
                { id: "3", ItemKey: "bold", ItemText: "Bold", ItemType: "toggle", ItemChecked: true },
                { id: "4", ItemKey: "italic", ItemText: "Italic", ItemType: "toggle" },
                { id: "7", ItemKey: "del", ItemText: "Delete", ItemDisabled: true },
            ]),
        },
        width: 420,
    },

    Tree: {
        Ctrl: TreeCtrl,
        parameters: {
            Items: mockDataset([
                { id: "1", ItemKey: "plant", ItemText: "Plant", ItemIconName: "Building" },
                { id: "2", ItemKey: "line1", ItemText: "Line 1", ItemParentKey: "plant" },
                { id: "3", ItemKey: "pump", ItemText: "Pump P-101", ItemParentKey: "line1" },
                { id: "4", ItemKey: "line2", ItemText: "Line 2", ItemParentKey: "plant", ItemDisabled: true },
            ]),
            DefaultExpandAll: true,
            SelectedKey: "pump",
        },
        width: 280,
    },

    AreaChart: {
        Ctrl: AreaChartCtrl,
        parameters: {
            Points: mockDataset([
                { id: "1", ItemSeries: "Inflow", ItemX: "2024-05-01T10:00:00Z", ItemY: 10, ItemColor: "#0078d4", ItemKey: "i1" },
                { id: "2", ItemSeries: "Inflow", ItemX: "2024-05-01T11:00:00Z", ItemY: 14, ItemKey: "i2" },
                { id: "3", ItemSeries: "Outflow", ItemX: "2024-05-01T10:00:00Z", ItemY: 8, ItemKey: "o1" },
                { id: "4", ItemSeries: "Outflow", ItemX: "2024-05-01T11:00:00Z", ItemY: 9, ItemKey: "o2" },
            ]),
            Height: 300,
            Width: 500,
            YAxisTitle: "m3/h",
        },
        width: 500,
    },

    DonutChart: {
        Ctrl: DonutChartCtrl,
        parameters: {
            Arcs: mockDataset([
                { id: "1", ItemCategory: "Red", ItemValue: 10, ItemColor: "#d13438", ItemKey: "red" },
                { id: "2", ItemCategory: "Blue", ItemValue: 14, ItemColor: "#0078d4", ItemKey: "blue" },
            ]),
            Height: 300,
            Width: 400,
        },
        width: 400,
    },

    GaugeChart: {
        Ctrl: GaugeChartCtrl,
        parameters: {
            Segments: mockDataset([
                { id: "1", ItemCategory: "Low", ItemValue: 30, ItemColor: "#107c10" },
                { id: "2", ItemCategory: "High", ItemValue: 70, ItemKey: "high" },
            ]),
            Height: 260,
            Width: 320,
            ChartValue: 45,
        },
        width: 320,
    },

    GroupedVerticalBarChart: {
        Ctrl: GroupedVerticalBarChartCtrl,
        parameters: {
            Items: mockDataset([
                { id: "1", ItemCategory: "Q1", ItemSeries: "Actual", ItemValue: 10, ItemColor: "#0078d4", ItemKey: "q1-actual" },
                { id: "2", ItemCategory: "Q1", ItemSeries: "Plan", ItemValue: 12, ItemKey: "q1-plan" },
                { id: "3", ItemCategory: "Q2", ItemSeries: "Actual", ItemValue: 20, ItemKey: "q2-actual" },
                { id: "4", ItemCategory: "Q2", ItemSeries: "Plan", ItemValue: 18, ItemKey: "q2-plan" },
            ]),
            Height: 300,
            Width: 500,
            YAxisTitle: "Units",
        },
        width: 500,
    },

    HorizontalBarChart: {
        Ctrl: HorizontalBarChartCtrl,
        parameters: {
            Items: mockDataset([
                { id: "1", ItemCategory: "Row 1", ItemSeries: "Used", ItemValue: 10, ItemColor: "#0078d4", ItemKey: "r1-used" },
                { id: "2", ItemCategory: "Row 1", ItemSeries: "Free", ItemValue: 5, ItemKey: "r1-free" },
                { id: "3", ItemCategory: "Row 2", ItemSeries: "Used", ItemValue: 8, ItemKey: "r2-used" },
            ]),
            Width: 500,
        },
        width: 500,
    },

    HorizontalBarChartWithAxis: {
        Ctrl: HorizontalBarChartWithAxisCtrl,
        parameters: {
            Bars: mockDataset([
                { id: "1", ItemCategory: "Q1", ItemValue: 10, ItemColor: "#0078d4", ItemKey: "q1" },
                { id: "2", ItemCategory: "Q2", ItemValue: 14, ItemColor: "#8764b8", ItemKey: "q2" },
            ]),
            Height: 260,
            Width: 500,
        },
        width: 500,
    },

    LineChart: {
        Ctrl: LineChartCtrl,
        parameters: {
            Points: mockDataset([
                { id: "1", ItemSeries: "Temp", ItemX: "2024-05-01T10:00:00Z", ItemY: 71.5, ItemColor: "#d13438", ItemKey: "t1" },
                { id: "2", ItemSeries: "Temp", ItemX: "2024-05-01T11:00:00Z", ItemY: 74, ItemKey: "t2" },
                { id: "3", ItemSeries: "Pressure", ItemX: "2024-05-01T10:00:00Z", ItemY: 3.1, ItemKey: "p1" },
                { id: "4", ItemSeries: "Pressure", ItemX: "2024-05-01T11:00:00Z", ItemY: 3.4, ItemKey: "p2" },
            ]),
            Height: 300,
            Width: 500,
            YAxisTitle: "Degrees",
            Title: "Reactor 1",
        },
        width: 500,
    },

    VerticalBarChart: {
        Ctrl: VerticalBarChartCtrl,
        parameters: {
            Bars: mockDataset([
                { id: "1", ItemCategory: "Q1", ItemValue: 10, ItemColor: "#0078d4", ItemKey: "q1" },
                { id: "2", ItemCategory: "Q2", ItemValue: 14, ItemColor: "#8764b8", ItemKey: "q2" },
            ]),
            Height: 300,
            Width: 500,
            YAxisTitle: "Units",
        },
        width: 500,
    },

    VerticalStackedBarChart: {
        Ctrl: VerticalStackedBarChartCtrl,
        parameters: {
            Items: mockDataset([
                { id: "1", ItemCategory: "Q1", ItemSeries: "Actual", ItemValue: 10, ItemColor: "#0078d4", ItemKey: "q1-actual" },
                { id: "2", ItemCategory: "Q1", ItemSeries: "Plan", ItemValue: 12, ItemKey: "q1-plan" },
                { id: "3", ItemCategory: "Q2", ItemSeries: "Actual", ItemValue: 20, ItemKey: "q2-actual" },
                { id: "4", ItemCategory: "Q2", ItemSeries: "Plan", ItemValue: 18, ItemKey: "q2-plan" },
            ]),
            Height: 300,
            Width: 500,
            YAxisTitle: "Units",
        },
        width: 500,
    },

    DatePicker: {
        Ctrl: DatePickerCtrl,
        parameters: { SelectedDate: new Date("2024-05-01T00:00:00Z"), InlinePopup: true },
        width: 240,
    },
};
