# Toolbar

Wraps Fluent UI v9 Toolbar/ToolbarButton/ToolbarToggleButton/ToolbarRadioGroup/ToolbarRadioButton/ToolbarDivider: a dataset-driven command bar with buttons, toggle buttons, radio buttons and dividers.

![Toolbar screenshot](../../../docs/screenshots/Toolbar.png)

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: components-toolbar--default, components-toolbar--small, components-toolbar--medium, components-toolbar--large, components-toolbar--vertical, components-toolbar--controlled-toggle-button, components-toolbar--controlled-radio, components-toolbar--subtle — see `parity/Toolbar.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Size | Enum | input | no | Toolbar size. |
| Vertical | TwoOptions | input | no | Stack the items vertically. |
| AriaLabel | SingleLine.Text | input | no | Accessible name for the toolbar. Fluent's own guidance requires a label (aria-label or aria-labelledby) whenever an app has more than one toolbar. |
| Appearance | Enum | input | no | Appearance of the buttons. |
| CheckedKeys | SingleLine.Text | output | no | Comma-joined keys of the checked toggle/radio items. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event (Select or Change). |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Item text for a click; 'true'/'false' (new checked state) for a change. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when a button item is clicked; EventKey holds its key. |
| OnChange | common-event | Raised when a toggle or radio item changes; EventKey is the item, EventValue its new state, CheckedKeys the full set. |

## Datasets

### Items

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemIconName` (SingleLine.Text)
- `ItemDisabled` (TwoOptions)
- `ItemType` (SingleLine.Text)
- `ItemChecked` (TwoOptions)
- `ItemValue` (SingleLine.Text)
- `ItemDisabledFocusable` (TwoOptions)

## Parity

Status: verified · Bundle tier: icons

Verified against the installed react-toolbar 9.8.8 .d.ts. Exports: Toolbar, ToolbarButton, ToolbarDivider, ToolbarToggleButton, ToolbarRadioButton, ToolbarRadioGroup, ToolbarGroup. ToolbarProps {size: 'small'|'medium'|'large', vertical, checkedValues: Record<string,string[]>, defaultCheckedValues, onCheckedValueChange(e, {name, checkedItems})} (the doc comment says small|medium but the type includes large; all three are mapped). ToolbarButton/ToolbarToggleButton/ToolbarRadioButton accept appearance (primary|subtle|transparent), disabled, disabledFocusable (now mapped to ItemDisabledFocusable) via Partial<Pick<ButtonProps/ToggleButtonProps, 'disabled'|'disabledFocusable'>> — iconPosition is NOT in that Pick, so it genuinely isn't an available prop on any Toolbar item type (not a deferral, a real absence, re-checked against the live .d.ts); ToolbarToggleButton and ToolbarRadioButton require name and value; ToolbarRadioGroup is a layout wrapper (consecutive radio items of the same group are wrapped in one). ItemType: button | toggle | radio | divider; ItemValue is the toggle/radio group name (default 'default'), the item key is the checked value. Checked state is controlled (checkedValues) and held in the control instance: it is re-seeded from ItemChecked only when keys/types/groups/checked flags change, so a user change is not overwritten by an unchanged dataset. A radio group keeps at most one checked item (the first ItemChecked wins).

## Unmapped Fluent props

- `ToolbarGroup / custom children (menus, dropdowns, inputs in a toolbar)`: Arbitrary children are not expressible in PCF; ToolbarGroup is only a layout wrapper.
- `defaultCheckedValues`: Replaced by ItemChecked in the dataset.
- `ToolbarButton appearance per item`: Appearance is one control-level property, not per item.
- `ToolbarButton/ToolbarToggleButton/ToolbarRadioButton iconPosition / tooltip`: iconPosition is not in those types' Partial<Pick<...>> of Button/ToggleButton props (re-verified against the live .d.ts, not a deferral); tooltip needs an arbitrary slot, not expressible in PCF.
- `ItemIconName`: Only names in the curated icon registry (core/icons.ts, ADR-0003) render; unknown names render no icon.

---
Generated from `specs/Toolbar.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
