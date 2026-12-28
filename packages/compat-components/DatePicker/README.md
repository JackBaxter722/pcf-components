# DatePicker

Wraps the Fluent UI v9 DatePicker from the pre-1.0 @fluentui/react-datepicker-compat package inside Field as a date-only picker (e.g. inspection due date) with time-zone-safe SelectedDate/SelectedDateText outputs.

![DatePicker screenshot](../../../docs/screenshots/DatePicker.png)

Family: Compat Components · Template: field · Fluent delivery: bundled

Storybook parity: compat-components-datepicker--default, compat-components-datepicker--controlled, compat-components-datepicker--custom-date-formatting, compat-components-datepicker--date-boundaries, compat-components-datepicker--date-range, compat-components-datepicker--disabled, compat-components-datepicker--error-handling, compat-components-datepicker--first-day-of-the-week, compat-components-datepicker--localized, compat-components-datepicker--required, compat-components-datepicker--text-input, compat-components-datepicker--week-numbers — see `parity/DatePicker.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| SelectedDate | DateAndTime.DateOnly | bound | no | The selected day (date only). Null when empty. |
| InputEvent | SingleLine.Text | input | no | Imperative command channel: Open, Close, Clear, SetDate:<yyyy-mm-dd>. |
| Label | SingleLine.Text | input | no | Field label. |
| Hint | SingleLine.Text | input | no | Field hint text shown under the control. |
| Required | TwoOptions | input | no | Field required indicator. |
| ValidationState | Enum | input | no | Field validation state. |
| ValidationMessage | SingleLine.Text | input | no | Field validation message. |
| Orientation | Enum | input | no | Label placement relative to the control. |
| Placeholder | SingleLine.Text | input | no | Text shown while no date is selected. |
| MinDate | DateAndTime.DateOnly | input | no | Earliest selectable day. |
| MaxDate | DateAndTime.DateOnly | input | no | Latest selectable day. |
| DateFormat | Enum | input | no | How the date is displayed in the input and parsed from typed text. |
| FirstDayOfWeek | Enum | input | no | First day of the week in the calendar. |
| ShowWeekNumbers | TwoOptions | input | no | Show week numbers in the calendar. |
| AllowTextInput | TwoOptions | input | no | Allow typing a date instead of only picking it. |
| ShowGoToToday | TwoOptions | input | no | Show the 'Go to today' link. Defaults to true, matching Fluent's own DatePicker default (confirmed in the installed useDatePicker.js: showGoToToday = true). |
| IsMonthPickerVisible | TwoOptions | input | no | Show the month picker beside the day picker. |
| HighlightCurrentMonth | TwoOptions | input | no | Highlight the current month in the month picker. |
| HighlightSelectedMonth | TwoOptions | input | no | Highlight the selected month in the month picker. |
| InlinePopup | TwoOptions | input | no | Render the calendar inline in the DOM instead of a portal. |
| Appearance | Enum | input | no | Appearance of the input (top-level DatePicker prop). |
| Size | Enum | input | no | Size of the input (top-level DatePicker prop). |
| SelectedDateText | SingleLine.Text | output | no | Selected day as ISO yyyy-MM-dd built from local date parts; empty when cleared. |
| IsOpen | TwoOptions | output | no | Whether the calendar popup is open. |
| ValidationError | SingleLine.Text | output | no | Last validation result: empty, invalid-input, out-of-bounds or required-input. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnChange | common-event | Raised when the selected date changes or is cleared. SelectedDate/SelectedDateText are updated first. |
| OnOpenChange | event | Raised when the calendar opens or closes; IsOpen holds the new state. |


## InputEvent commands

- `Open`: Opens the calendar.
- `Close`: Closes the calendar.
- `Clear`: Clears the selected date.
- `SetDate:yyyy-mm-dd`: Sets the selected date from an ISO date (invalid text is ignored).

## Parity

Status: verified · Bundle tier: bundled-fluent

DatePicker is NOT exported by @fluentui/react-components at 9.46.2 or 9.68.0 (docs/adr/0002); it lives in the separate pre-1.0 @fluentui/react-datepicker-compat (0.6.42, hoisted in the repo root node_modules), so it is bundled (own FluentProvider with webLightTheme; host theme changes do not propagate, ADR-0004), sizeTier bundled-fluent. DatePickerProps read from its .d.ts: value (Date|null), onSelectDate, minDate/maxDate, formatDate/parseDateFromString, firstDayOfWeek, showWeekNumbers, allowTextInput, showGoToToday, highlightCurrentMonth/SelectedMonth, isMonthPickerVisible, showMonthPickerAsOverlay, inlinePopup, open/onOpenChange, onValidationResult, disabled, required, placeholder. appearance/size are top-level DatePicker props (inherited from the Input primary slot); they are not passed through root, whose type is the span slot. Date handling: the value is a date-only calendar day. The control reads the bound SelectedDate with its LOCAL y/m/d and emits local-midnight Dates, never UTC math (toISOString would shift the day for users west of UTC). SelectedDateText is the ISO yyyy-MM-dd built from local components ("" when cleared) for Power Fx/Patch to Date columns. How the Power Apps host materialises DateAndTime.DateOnly (time-zone-independent vs user-local) was NOT verified against a live host (UNVERIFIED). null/clear: onSelectDate(null|undefined) (cleared text with allowTextInput, or Clear command) yields SelectedDate null and an empty SelectedDateText, still raising OnChange. Text entry: DateFormat selects the display format (iso, day-month-year, month-day-year, locale); parseDateFromString is strict for iso, day-month-year and month-day-year (rejects 31/02 and malformed text so DatePicker reports 'invalid-input' through the ValidationError output); the locale format relies on Date.parse and is lenient. Dates outside MinDate/MaxDate are reported as 'out-of-bounds'. The package is pre-1.0: its API can break between 0.x releases. Fluent 2 guidance site was unreachable from this environment (DNS-blocked), so divergence from guidance was not assessed; see docs/adr/0007.

## Unmapped Fluent props

- `value / onSelectDate / open / onOpenChange / onValidationResult`: Wired internally to SelectedDate, OnChange, IsOpen/OnOpenChange and ValidationError.
- `defaultValue / defaultOpen`: Uncontrolled mode is meaningless in PCF.
- `formatDate / parseDateFromString`: Functions are not expressible; DateFormat selects a built-in pair.
- `strings (CalendarStrings) / dateTimeFormatter`: Localisation objects/functions are not expressible; Fluent's English defaultDatePickerStrings are used (UNVERIFIED whether the host locale should drive them).
- `firstWeekOfYear`: Rarely needed; Fluent default (FirstFullWeek) is used.
- `today / initialPickerDate`: Not exposed; the client's current date is used.
- `underlined / borderless`: Legacy props; the Appearance enum (underline) covers them via the Input root slot.
- `openOnClick / disableAutoFocus / allFocusable / showCloseButton`: Not exposed; Fluent defaults are kept (disableAutoFocus=true would be an accessibility violation per its own doc comment).
- `positioning / mountNode`: Positioning objects and DOM mount nodes are not expressible in PCF.
- `calendar / popupSurface / root slot overrides`: Arbitrary slot props/render functions are not expressible in PCF.
- `as/ref`: Polymorphism and refs are not expressible.

---
Generated from `specs/DatePicker.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
