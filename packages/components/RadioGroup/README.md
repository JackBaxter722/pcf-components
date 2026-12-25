# RadioGroup

Wraps Fluent UI v9 RadioGroup/Radio as a single-select list of options from the Options dataset, in the same Field (Label/Hint/Required/ValidationState) shape as Dropdown/Combobox/Input.

![RadioGroup screenshot](../../../docs/screenshots/RadioGroup.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-radiogroup--default, components-radiogroup--horizontal, components-radiogroup--disabled, components-radiogroup--disabled-item, components-radiogroup--required — see `parity/RadioGroup.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| DefaultSelectedKey | SingleLine.Text | input | no | Initial selection (an Options ItemKey). Applied once, and again whenever this value itself changes; a later user pick is not overwritten by an unchanged default. |
| Layout | Enum | input | no | How the Radio items are arranged. |
| Label | SingleLine.Text | input | no | Field label. |
| Hint | SingleLine.Text | input | no | Field hint text below the group. |
| Required | TwoOptions | input | no | Marks the field as required and every Radio item as required. |
| ValidationState | Enum | input | no | Field validation state. |
| ValidationMessage | SingleLine.Text | input | no | Field validation message. |
| Orientation | Enum | input | no | Field label/content orientation. |
| SelectedKey | SingleLine.Text | output | no | ItemKey of the selected option. |
| SelectedText | SingleLine.Text | output | no | ItemText of the selected option. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnChange | common-event | Raised when the selection changes. SelectedKey/SelectedText are updated first. |

## Datasets

### Options

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemDisabled` (TwoOptions)

## Parity

Status: verified · Bundle tier: none

Verified against the installed react-radio .d.ts. Real exports: RadioGroup (name, value, defaultValue, onChange -> RadioGroupOnChangeData{value}, layout: 'vertical'|'horizontal'|'horizontal-stacked', disabled, required), Radio (value, disabled, labelPosition). The control is fully controlled: RadioGroup's value is driven by the live SelectedKey, same pattern as Dropdown's selection store; a Radio is rendered per Options row using the shared ItemKey/ItemText/ItemDisabled dataset fields also used by Dropdown's Options dataset, so the two datasets are interchangeable (e.g. reuse one set of option records for both a Dropdown and a RadioGroup bound to the same choice field). DefaultSelectedKey seeds the initial selection the same way Dropdown's DefaultSelectedKeys does, applied only when the bound value changes so a user pick is never overwritten by an unchanged default. The group-level disabled/required apply to every Radio; ItemDisabled additionally disables a single option. labelPosition is left at Fluent's default ('after', or 'below' under horizontal-stacked) since there is no per-item override need for a flat option list. Fluent 2 guidance site was not consultable (DNS-blocked), so divergence vs. guidance was not assessed.

## Unmapped Fluent props

- `RadioGroup name`: Generated internally per instance; not configurable.
- `Radio labelPosition`: Not exposed per item; left at Fluent's default for a flat option list.
- `Radio label slot (rich content)`: Arbitrary child content is not expressible in PCF; label is ItemText only.

---
Generated from `specs/RadioGroup.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
