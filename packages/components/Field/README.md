# Field

A single Field wrapper that switches between Fluent UI v9's own most common form controls (Input, Textarea, Checkbox, Switch, Dropdown, Combobox, RadioGroup) via ControlType, plus the InfoLabel info button next to its label.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-field--default, components-field--info, components-field--component-examples — see `parity/Field.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| ControlType | Enum | input | no | Which Fluent control this Field renders. |
| Value | SingleLine.Text | bound | no | Bound text value, used when ControlType is input, textarea or combobox. |
| Checked | TwoOptions | bound | no | Bound checked state, used when ControlType is checkbox or switch. |
| DefaultSelectedKey | SingleLine.Text | input | no | Initial selected Options key, used when ControlType is dropdown, combobox or radiogroup (applied once, then the maker drives selection by reading SelectedKey/OnChange). |
| Placeholder | SingleLine.Text | input | no | Placeholder text, used when ControlType is input, textarea, dropdown or combobox. |
| Size | Enum | input | no | Fluent control size, also applied to the Field wrapper's own label size (ignored by radiogroup, which has no size prop). |
| Label | SingleLine.Text | input | no | Field label; for ControlType checkbox/switch this becomes the checkbox/switch's own label instead (Fluent's own documented pattern - Field's wrapper label slot is left unused for those two). |
| Info | SingleLine.Text | input | no | Tooltip text shown via an info button next to the label; the label renders as plain text when this is empty. Not used when ControlType is checkbox/switch (there is no Field-level label to attach it to). |
| Hint | SingleLine.Text | input | no | Field hint text shown under the control. |
| Required | TwoOptions | input | no | Field wrapper's required indicator. |
| ValidationMessage | SingleLine.Text | input | no | Field wrapper's validation message. |
| ValidationState | Enum | input | no | Field wrapper's validation state. |
| Appearance | Enum | input | no | Fluent visual style, used when ControlType is input, textarea, dropdown or combobox. |
| Type | Enum | input | no | Native input type, used only when ControlType is input. |
| Orientation | Enum | input | no | Label placement relative to the control. |
| SelectedKey | SingleLine.Text | output | no | Selected Options key, set when ControlType is dropdown, combobox or radiogroup. |
| SelectedText | SingleLine.Text | output | no | Selected Options display text, set when ControlType is dropdown, combobox or radiogroup. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnChange | common-event | Raised when Value, Checked or SelectedKey changes, whichever applies to the current ControlType. |

## Datasets

### Options

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemDisabled` (TwoOptions)

## Parity

Status: verified · Bundle tier: none

FieldComponentExamples.stories.tsx is Fluent's own documented proof that 'Field can be used with any input components in this library' (Input, Textarea, Combobox, SpinButton, Checkbox, Slider, Switch, RadioGroup all shown wrapped in one Field each). This control narrows that real list to the 7 kinds that take a single text/boolean value or a single-select dataset - Input, Textarea, Checkbox, Switch, Dropdown, Combobox, RadioGroup - leaving SpinButton/Slider (numeric drag controls, a different interaction model, better served by a future dedicated control) unmapped, same reasoning as every other deliberately-excluded prop in this repo. ControlType switches which Fluent control renders inside the same Field wrapper. Crucially, that same story shows Field's own label slot is NOT used for Checkbox/Switch ('Checkboxes use their own label instead of the Field label') - Checkbox and Switch already have their own built-in label prop next to the check mark, so for those two ControlType values, Label is passed to the inner control's own label instead of Field's wrapper label slot (Field's wrapper still supplies Hint/Required/ValidationState/ValidationMessage around it); every other ControlType uses Field's label slot normally (RadioGroup's own real stories label the whole group this way, matching this control's existing RadioGroup control). Value (bound text) is used for input/textarea/combobox (the closed box's text once selected); Checked (bound boolean, new) is used for checkbox/switch; Options (new dataset, same ItemKey/ItemText/ItemDisabled shape as the existing Dropdown/Combobox/RadioGroup controls' own Options datasets) plus DefaultSelectedKey (new input) and SelectedKey/SelectedText (new outputs) are used for dropdown/combobox/radiogroup, single-select only (see unmappedProps for Multiselect). Appearance/Size/Placeholder/Type keep exactly the same meaning as every other field-template control already verified in this repo (Input/Textarea/Dropdown/Combobox); each is simply ignored by the Fluent sub-components that have no such prop (Checkbox/Switch/RadioGroup have no appearance; RadioGroup has no size). Size is now also passed to FluentField.size (react-field .d.ts: size?: small|medium|large), so the wrapper label scales with the chosen control size instead of always rendering at Field's medium default.

## Unmapped Fluent props

- `children as a render function / arbitrary control composition`: PCF has no children slot (docs/adr/0007); ControlType covers the 7 real Fluent controls that take a single text/boolean value or single-select dataset, the shapes PCF can express.
- `SpinButton / Slider as ControlType values`: Both are real controls FieldComponentExamples.stories.tsx shows wrapped in Field, but both are numeric drag/stepper interactions, a genuinely different input model from text/boolean/single-select - better served by a future dedicated control (as DatePicker, Checkbox, Switch etc. already are) than squeezed into this switch.
- `Multiselect / Freeform / Clearable / Positioning / open-close InputEvent (dropdown, combobox)`: Already fully available on the dedicated Dropdown/Combobox controls; Field's dropdown/combobox modes stay single-select to keep one bound SelectedKey/SelectedText pair meaningful for every ControlType, not just these two.
- `Resize / Rows / MaxLength (textarea)`: Already available on the dedicated Textarea control; Field's textarea mode is the plain multi-line box.
- `Layout (radiogroup)`: Already available on the dedicated RadioGroup control.
- `Appearance "underline" when ControlType is textarea`: Textarea has no underline appearance (same exclusion already made in the dedicated Textarea control's own spec); Field falls back to outline for that one combination.
- `Option grouping / secondary text (ItemType header/divider, ItemSecondaryText)`: Already available via the dedicated Dropdown/Combobox controls' own, larger Options dataset; Field's Options dataset is the plain flat list every ControlType can use the same way.
- `contentBefore/contentAfter (input)`: Arbitrary React-node slots aren't expressible; same exclusion already made for Input.
- `appearance (filled-darker-shadow/filled-lighter-shadow)`: Deprecated InputProps values, excluded from the Appearance enum, same exclusion already made for Input.

---
Generated from `specs/Field.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
