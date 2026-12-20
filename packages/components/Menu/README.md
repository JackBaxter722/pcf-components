# Menu

Wraps Fluent UI v9 Menu/MenuTrigger/MenuPopover/MenuList/MenuItem/MenuItemCheckbox/MenuItemRadio/MenuGroup/MenuDivider: a trigger button that opens a dataset-driven menu with items, checkbox/radio groups, headers, dividers and one level of submenu.

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: components-menu-menu--default, components-menu-menu--menu-items-with-icons, components-menu-menu--checkbox-items, components-menu-menu--controlled-checkbox-items, components-menu-menu--radio-items, components-menu-menu--controlled-radio-items, components-menu-menu--grouping-items, components-menu-menu--nested-submenus, components-menu-menu--controlling-open-and-close, components-menu-menu--secondary-content-for-menu-items — see `parity/Menu.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: Open, Close, Toggle. |
| Label | SingleLine.Text | input | no | Text of the trigger button. |
| Appearance | Enum | input | no | Trigger button appearance. |
| Size | Enum | input | no | Trigger button size. |
| OpenOnHover | TwoOptions | input | no | Open the menu when the pointer hovers the trigger. |
| PersistOnItemClick | TwoOptions | input | no | Keep the menu open after an item is activated. |
| Position | Enum | input | no | Side of the trigger the root popover opens on. Submenus are unaffected; they keep Fluent's own cascading default. |
| Align | Enum | input | no | Alignment of the root popover along the chosen side (before/after: start = top, end = bottom). |
| IsOpen | TwoOptions | output | no | True while the menu popover is open. |
| SelectedKey | SingleLine.Text | output | no | Key of the most recently activated item. |
| CheckedKeys | SingleLine.Text | output | no | Comma-joined keys of all checked checkbox/radio items. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event (item text, checked state, or open state). |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when a plain (non-checkbox/radio) item is activated; SelectedKey/EventKey hold its key. Checkbox/radio items raise OnChange instead. |
| OnChange | common-event | Raised when a checkbox/radio item changes; CheckedKeys, EventKey and EventValue ('true'/'false') describe the change. |
| OnOpenChange | event | Raised when the user opens or closes the menu (not for InputEvent commands); IsOpen and EventValue ('true'/'false') hold the new state. |

## Datasets

### Items

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemIconName` (SingleLine.Text)
- `ItemDisabled` (TwoOptions)
- `ItemParentKey` (SingleLine.Text)
- `ItemType` (SingleLine.Text)
- `ItemChecked` (TwoOptions)
- `ItemValue` (SingleLine.Text)
- `ItemSecondaryText` (SingleLine.Text)

## InputEvent commands

- `Open`: Opens the menu.
- `Close`: Closes the menu.
- `Toggle`: Toggles the menu.

## Parity

Status: verified · Bundle tier: icons

Verified against the installed react-menu 9.25.10 .d.ts. Controlled API confirmed: MenuProps {open, defaultOpen, onOpenChange(e, {open, type}), checkedValues: Record<string,string[]>, defaultCheckedValues, onCheckedValueChange(e, {name, checkedItems}), hasIcons, hasCheckmarks, persistOnItemClick, openOnHover, openOnContext, positioning, inline, mountNode}. The control is fully controlled: open lives in the IsOpen output (driven by onOpenChange and the InputEvent Open/Close/Toggle commands) and checked values live in an internal Record<name,string[]> seeded from ItemChecked and re-seeded only when the dataset's keys/checked flags change; CheckedKeys exposes the checked item keys of all groups, comma-joined. ItemType values: item | checkbox | radio | divider | header. ItemValue is the checkbox/radio group name (defaults to 'default'); the item key is the Fluent item value. A header item opens a MenuGroup (MenuGroupHeader gives the group its aria-labelledby automatically) that runs until the next header or divider. ItemParentKey: an item that has children renders as a nested Menu (MenuTrigger + MenuItem + MenuPopover) one level deep; descendants deeper than that are flattened into that submenu's list, not nested further. hasIcons/hasCheckmarks are derived from the dataset so item text aligns. Root popover renders in a portal on document.body (Fluent default). Platform delivery: the trigger is a Fluent Button, so it follows the host theme. Checkbox/radio items raise OnChange only (not also OnSelect) because both write the shared EventName/EventValue outputs and the second would overwrite the first; activating any item also closes the menu, so OnOpenChange handlers should read IsOpen rather than EventName. Divergence vs Fluent 2 guidance NOT assessed: the Fluent 2 guidance site is DNS-blocked here and was not consulted. POSITIONING: positioning's real type (@fluentui/react-positioning, re-verified) is PositioningShorthand = PositioningProps | PositioningShorthandValue, where PositioningShorthandValue is the same above/below/before/after (+ -start/-end/-top/-bottom) shorthand already exposed by Popover/TeachingPopover; Position+Align are now exposed the same way (passed as the {position, align} object form), applied only to the root popover, not to nested submenus, which keep Fluent's own cascading placement.

## Unmapped Fluent props

- `Menu children (MenuTrigger custom trigger / render-function trigger)`: Arbitrary React children are not expressible in PCF; the trigger is always a Fluent Button labelled by Label.
- `Menu target / anchor to custom target / openOnContext`: Anchoring to an arbitrary canvas element is not possible from inside a PCF control; openOnContext would need a host element to right-click.
- `Menu positioning advanced options (offset, fallbackPositions, autoSize, flipBoundary, coverTarget...)`: positioning accepts PositioningShorthand = PositioningProps | PositioningShorthandValue (@fluentui/react-positioning, re-verified); only position + align are exposed (root popover only), the same shorthand subset already exposed by Popover/TeachingPopover. The full object form's other fields are not expressible as flat PCF properties.
- `Menu inline / mountNode`: Portal mounting is left at the Fluent default (document.body); a PCF control has no stable mount node to offer.
- `Nested submenus deeper than one level`: Only one submenu level is nested (ItemParentKey of a root item). Items nested deeper are flattened into the first-level submenu list, so a 3+ level hierarchy cannot be fully expressed. Submenu open state is not exposed (only the root IsOpen); controlled nested submenu open state (story 'nested-submenus-controlled') is not mapped.
- `MenuItemLink / MenuItem href navigation`: The control never navigates the host page; ItemHref is not read. Handle navigation in Power Fx from OnSelect.
- `MenuItemSwitch, MenuSplitGroup, MenuItem subText (multiline), MenuItem persistOnClick per item`: Not verified as needed and no matching shared ItemType; could be added with new ItemType values. Only the menu-level PersistOnItemClick is mapped.
- `MenuItem checkmark/submenuIndicator/content slot overrides, closeOnScroll, hoverDelay, surfaceMotion`: Slot overrides and motion objects are not expressible in PCF; closeOnScroll/hoverDelay not needed.
- `ItemIconName`: Only names in the curated icon registry (core/icons.ts, ADR-0003) render; unknown names render no icon.

---
Generated from `specs/Menu.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
