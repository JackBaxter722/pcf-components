# Combobox

Wraps Fluent UI v9 Combobox (a typeable input with an option list) inside Field; type to filter the dataset options or, with Freeform, enter text that is not in the list. Distinct from Dropdown (no typing) and Select (native <select>).

![Combobox screenshot](../../../docs/screenshots/Combobox.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-combobox--default, components-combobox--appearance, components-combobox--size, components-combobox--multiselect, components-combobox--clearable, components-combobox--controlled, components-combobox--controlling-open-and-close, components-combobox--freeform, components-combobox--filtering, components-combobox--grouped, components-combobox--complex-options, components-combobox--disabled — see `parity/Combobox.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Value | SingleLine.Text | bound | no | The text in the input (typed text, or the selected option text). Power Fx can set it. |
| Freeform | TwoOptions | input | no | Allow text that does not match any option to stay in the input. |
| InputEvent | SingleLine.Text | input | no | Imperative command channel: Open, Close, Clear, SetSelection:<comma-joined keys>. |
| DefaultSelectedKeys | SingleLine.Text | input | no | Selected option keys (comma-joined). Applied initially and every time the value changes, so Power Fx can also drive the selection; keys containing commas are not supported. |
| Placeholder | SingleLine.Text | input | no | Text shown while nothing is selected. |
| Appearance | Enum | input | no | Fluent appearance. |
| Size | Enum | input | no | Fluent size. |
| Multiselect | TwoOptions | input | no | Allow selecting several options. |
| Clearable | TwoOptions | input | no | Show a clear button when something is selected. |
| InlinePopup | TwoOptions | input | no | Render the option list inline in the DOM instead of a portal. Fluent's own guidance recommends setting this to true when possible: Safari does not support aria-owns, so without it, iOS VoiceOver cannot swipe-navigate between the trigger and the options. |
| Positioning | Enum | input | no | Where the option list opens relative to the control (PositioningShorthand subset). |
| Label | SingleLine.Text | input | no | Field label. |
| Hint | SingleLine.Text | input | no | Field hint text shown under the control. |
| Required | TwoOptions | input | no | Field required indicator. |
| ValidationState | Enum | input | no | Field validation state. |
| ValidationMessage | SingleLine.Text | input | no | Field validation message. |
| Orientation | Enum | input | no | Label placement relative to the control. |
| SelectedKey | SingleLine.Text | output | no | Key of the selected option (first key when Multiselect). |
| SelectedKeys | SingleLine.Text | output | no | Comma-joined keys of all selected options. |
| SelectedText | SingleLine.Text | output | no | Display text of the selected option(s), comma-joined. |
| IsOpen | TwoOptions | output | no | Whether the option list is open. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnChange | common-event | Raised when the input text changes by typing, or when the selection changes/clears. Value is updated first. |
| OnSelect | common-event | Raised when an option is picked, unpicked or the selection is cleared (Fluent onOptionSelect). Raised before OnChange for the same action. |
| OnOpenChange | event | Raised when the option list opens or closes; IsOpen holds the new state. |

## Datasets

### Options

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemDisabled` (TwoOptions)
- `ItemSecondaryText` (SingleLine.Text)
- `ItemType` (SingleLine.Text)

## InputEvent commands

- `Open`: Opens the option list.
- `Close`: Closes the option list.
- `Clear`: Clears the selection and the text.
- `SetSelection:keys`: Sets the selection to the comma-joined keys (single select keeps the first); the text follows the selection.

## Parity

Status: verified · Bundle tier: none

Prop surface read from the installed react-combobox .d.ts: ComboboxProps = <input> props + ComboboxBaseProps + freeform. Typed text arrives through the input's native onChange; selection through onOptionSelect (verified in lib/utils/useSelection.js and useInputTriggerSlot.js). Event decision: OnChange is raised for ANY change of what the user sees/commits (typed text -> EventName 'Change'; selection or clear -> EventName 'Select'/'Clear'), while the reserved common event OnSelect is raised only when an option is picked/unpicked/cleared (the equivalent of Fluent's onOptionSelect), so a selection raises both OnSelect then OnChange; handlers that only care about picks use OnSelect, handlers that track the text use OnChange. OnOpenChange is a custom event with IsOpen output. The bound Value is the text in the input: typed text, or the selected option text(s) (multiselect shows the texts comma-joined) when nothing is being typed. Fluent's own typed-text reset (setValue(undefined) on blur/select) is a no-op for a controlled value, so the control resets the typed text itself on select and on blur when Freeform is off. Freeform keeps typed text that matches no option and does not change the selection; SelectedKey(s) then stay as they were. Combobox does not filter by itself (useComboboxFilter is an @internal helper), so the control filters options by case-insensitive substring of text/secondary text while text is being typed and shows a 'No results' row when none match. Option has no secondary-text prop in 9.46.2, so ItemSecondaryText renders inside the Option children (text prop keeps the plain label). Fluent 2 guidance site was unreachable from this environment (DNS-blocked), so divergence from guidance was not assessed; see docs/adr/0007.

## Unmapped Fluent props

- `defaultSelectedOptions / defaultValue / defaultOpen`: Uncontrolled mode is meaningless in PCF; selection and open state are controlled by the control and exposed as outputs (DefaultSelectedKeys seeds them).
- `selectedOptions / value / open / onOptionSelect / onOpenChange`: Wired internally to the SelectedKey(s)/IsOpen outputs, OnChange and OnOpenChange rather than exposed as props.
- `onActiveOptionChange`: Highlight changes are transient UI state; not surfaced to Power Fx.
- `disableAutoFocus`: Accessibility-hostile default override; not exposed.
- `mountNode`: Portal mount nodes are DOM references and not expressible in PCF.
- `positioning (object form)`: Only the string shorthand values below/above/before/after (+ -start/-end) are exposed; offset/overflow/fallback objects are not expressible.
- `root/button/input/expandIcon/clearButton/clearIcon/listbox slot overrides`: Arbitrary slot props/render functions are not expressible in PCF.
- `Option children (rich content), OptionGroup custom content`: Only text + optional ItemSecondaryText is rendered; arbitrary children are not expressible.
- `as/ref`: Polymorphism and refs are not expressible.
- `defaultValue`: Bound Value replaces it.
- `input-level props (onChange/onBlur/maxLength/...)`: Native input props other than the handled ones are not exposed.

---
Generated from `specs/Combobox.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
