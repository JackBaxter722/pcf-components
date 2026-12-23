# PeoplePicker

A configuration of the generic Fluent UI v9 TagPicker (there is no PeoplePicker/Persona picker component in Fluent v9): search a People dataset by typed text and keep the chosen people as dismissible Tags with Avatar initials. Not a separate Fluent component.

![PeoplePicker screenshot](../../../docs/screenshots/PeoplePicker.png)

Family: Components · Template: dataset · Fluent delivery: bundled

Storybook parity: components-tagpicker--default, components-tagpicker--filtering, components-tagpicker--single-select, components-tagpicker--size, components-tagpicker--appearance, components-tagpicker--disabled, components-tagpicker--grouped — see `parity/PeoplePicker.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: Open, Close, Clear, SetSelection:<comma-joined keys>. |
| DefaultSelectedKeys | SingleLine.Text | input | no | Selected people keys (comma-joined). Applied initially and every time the value changes; unknown keys are ignored when rendering but kept in SelectedKeys; keys containing commas are not supported. |
| Placeholder | SingleLine.Text | input | no | Placeholder of the search input. |
| Appearance | Enum | input | no | TagPicker appearance. |
| Size | Enum | input | no | TagPicker size (its own scale, not small/medium/large). |
| Multiselect | TwoOptions | input | no | Allow several people to be selected. |
| Inline | TwoOptions | input | no | Render the suggestion list in DOM order instead of a portal on document.body. |
| Label | SingleLine.Text | input | no | Field label. |
| Hint | SingleLine.Text | input | no | Field hint text shown under the control. |
| Required | TwoOptions | input | no | Field required indicator. |
| ValidationState | Enum | input | no | Field validation state. |
| ValidationMessage | SingleLine.Text | input | no | Field validation message. |
| Orientation | Enum | input | no | Label placement relative to the control. |
| SelectedKeys | SingleLine.Text | output | no | Comma-joined keys of the selected people. |
| SelectedKey | SingleLine.Text | output | no | Key of the first selected person. |
| SelectedText | SingleLine.Text | output | no | Names of the selected people, comma-joined. |
| IsOpen | TwoOptions | output | no | Whether the suggestion list is open. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when a person is added or removed (Fluent onOptionSelect / tag dismiss). EventName is Select or Remove; SelectedKeys is updated first. |
| OnOpenChange | event | Raised when the suggestion list opens or closes; IsOpen holds the new state. |

## Datasets

### People

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemSecondaryText` (SingleLine.Text)
- `ItemDisabled` (TwoOptions)
- `ItemImageUrl` (SingleLine.Text)

## InputEvent commands

- `Open`: Opens the suggestion list.
- `Close`: Closes the suggestion list.
- `Clear`: Removes all selected people and clears the search text.
- `SetSelection:keys`: Sets the selection to the comma-joined keys (unknown keys are dropped; single select keeps the first).

## Parity

Status: verified · Bundle tier: bundled-fluent

THIS IS A CONFIGURATION OF THE GENERIC TagPicker, NOT A SEPARATE FLUENT COMPONENT: Fluent v9 has no PeoplePicker. Composition (names verified in the nested react-tag-picker .d.ts): TagPicker > TagPickerControl > [TagPickerGroup > Tag (media=Avatar, secondaryText, dismissible)] + TagPickerInput, and TagPickerList > TagPickerOption (media=Avatar, secondaryContent). TagPicker is absent from @fluentui/react-components 9.46.2 (grep of the root index.d.ts finds no TagPicker export), hence delivery bundled with its own FluentProvider (webLightTheme; host theme changes do not propagate, ADR-0004). The live Storybook inventory lists TagPicker under Components (components-tagpicker--*), not Preview. Behaviour decisions: selection is constrained to the People dataset (TagPicker never creates tags from free text; the input text is only a search query, reset after each pick); the query matches ItemText or ItemSecondaryText case-insensitively; already-selected people are removed from the list; a 'No matches' row (not an option) shows when nothing matches. Multiselect=false keeps only the last picked person (TagPicker has no single-select prop; the story does the same by trimming selectedOptions). Avatar initials are derived by Fluent from `name` (react-avatar getInitials) and ItemImageUrl, when present, becomes the Avatar image. Event mapping: the user's 'OnOptionSelect' maps to the reserved common event OnSelect (Fluent's onOptionSelect, fired on every add, remove or dismiss; EventName is Select or Remove, EventKey the person's key, EventValue the person's text); OnChange is not used; OnOpenChange is a custom event with IsOpen output. selectedOptions are controlled by the control (SelectedKeys output, DefaultSelectedKeys input, InputEvent commands). Fluent 2 guidance site was unreachable from this environment (DNS-blocked), so divergence from guidance was not assessed; see docs/adr/0007.

## Unmapped Fluent props

- `selectedOptions / defaultSelectedOptions / open / defaultOpen / onOptionSelect / onOpenChange`: Wired internally to SelectedKeys/IsOpen outputs, OnSelect and OnOpenChange; uncontrolled mode is meaningless in PCF.
- `TagPickerButton / noPopover`: Button trigger and popover-less variants are not a people-search UX.
- `TagPickerOptionGroup / group headers`: Not needed for a flat people list.
- `Tag secondaryAction / TagPickerControl secondaryAction/expandIcon`: Arbitrary slot content is not expressible in PCF.
- `Tag appearance/shape/size, InteractionTag`: Tags are use Fluent defaults except shape=rounded; not exposed.
- `positioning`: Positioning objects are not expressible in PCF; Fluent default (below) is used.
- `TagPickerInput clearable / disableAutoFocus / mountNode`: Not exposed; clearing is via the Clear command.
- `useTagPickerFilter`: The control filters the dataset itself (case-insensitive substring over name and secondary text).
- `Persona / Avatar badge, presence, color`: Out of scope; only name-derived initials and an optional image are wired.

---
Generated from `specs/PeoplePicker.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
