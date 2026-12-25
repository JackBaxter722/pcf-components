# Dropdown

Wraps Fluent UI v9 Dropdown (a button-triggered listbox, no typing) inside Field as a dataset-driven single/multi select (e.g. status, asset class). Distinct from Select (native <select>) and Combobox (typeable).

![Dropdown screenshot](../../../docs/screenshots/Dropdown.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-dropdown--default, components-dropdown--appearance, components-dropdown--size, components-dropdown--multiselect, components-dropdown--clearable, components-dropdown--controlled, components-dropdown--controlling-open-and-close, components-dropdown--grouped, components-dropdown--complex-options, components-dropdown--disabled, components-dropdown--with-field — see `parity/Dropdown.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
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
| OnChange | common-event | Raised when the selection changes (user pick, clear button, Clear/SetSelection command). SelectedKey(s) are updated first. |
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
- `Clear`: Clears the selection.
- `SetSelection:keys`: Sets the selection to the comma-joined keys (single select keeps the first).

## Parity

Status: verified · Bundle tier: none

Prop surface read from the installed react-combobox .d.ts (DropdownProps = ComboboxBaseProps: appearance, clearable, defaultOpen, defaultValue, disableAutoFocus, inlinePopup, mountNode, multiselect, onActiveOptionChange, onOpenChange, onOptionSelect, open, placeholder, positioning, selectedOptions, size, value). Dropdown is the non-editable listbox trigger (role=combobox on a <button>); Select wraps the browser's native <select> and Combobox adds a typeable input (see the Combobox control). Option has no secondary-text prop in 9.46.2 (OptionProps: disabled, value, text, children), so ItemSecondaryText is rendered as a muted second line inside the Option children while `text` keeps the plain label used for the trigger and type-to-find. ItemType header/divider map to OptionGroup(label)/Divider, both verified exports. Selection and open state are controlled: the control holds them, exposes SelectedKey/SelectedKeys/SelectedText/IsOpen outputs, accepts DefaultSelectedKeys (re-applied whenever it changes) and InputEvent commands. `value` IS controlled (the selected option texts joined with ", "): Option children are mounted only while the list is open, so Fluent cannot derive the trigger text from selectedOptions when closed, and the d.ts says value must be controlled together with selectedOptions. OnChange is the common event for any selection change (including Clear and clear-button); OnSelect is not used; OnOpenChange is a custom event (ADR-0005/0006) with IsOpen updated before it fires. Fluent 2 guidance site was unreachable from this environment (DNS-blocked), so divergence from guidance was not assessed; see docs/adr/0007.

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

---
Generated from `specs/Dropdown.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
