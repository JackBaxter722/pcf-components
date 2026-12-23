# Nav

Wraps Fluent UI v9 NavDrawer/NavDrawerHeader/NavDrawerBody/Hamburger/NavItem/NavCategory/NavCategoryItem/NavSubItemGroup/NavSubItem/NavSectionHeader/NavDivider as a dataset-driven inline navigation drawer with a hamburger toggle (bundled Fluent 9.68.0: Nav is absent from the 9.46.2 platform library).

![Nav screenshot](../../../docs/screenshots/Nav.png)

Family: Components · Template: dataset · Fluent delivery: bundled

Storybook parity: components-nav--basic, components-nav--controlled, components-nav--variable-density-items — see `parity/Nav.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: Open, Close, Toggle (the hamburger drawer state). |
| DefaultOpen | TwoOptions | input | no | Initial drawer state (open = expanded) at control load. |
| SelectedKey | SingleLine.Text | bound | no | Key of the selected item. Set from Power Fx to select an item; updated when the user selects one. |
| Density | Enum | input | no | Vertical density of the items. |
| Multiple | TwoOptions | input | no | Allow several categories to be expanded at the same time. |
| HamburgerLabel | SingleLine.Text | input | no | Accessible label of the hamburger button (default 'Navigation'). |
| IsOpen | TwoOptions | output | no | True while the drawer is open (expanded); false when collapsed. |
| ExpandedKeys | SingleLine.Text | output | no | Comma-separated keys of the currently expanded categories. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event (item text, or open state). |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when a nav item or sub-item is selected; SelectedKey/EventKey hold its key. |
| OnOpenChange | event | Raised when the user toggles the hamburger (not for InputEvent commands); IsOpen and EventValue ('true'/'false') hold the new state. |
| OnCategoryToggle | event | Raised when the user expands or collapses a category (not for InputEvent commands, nor for the auto-expand that follows selecting one of its sub-items); ExpandedKeys, EventKey (category key) and EventValue ('true'/'false') hold the result. |

## Datasets

### Items

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemIconName` (SingleLine.Text)
- `ItemDisabled` (TwoOptions)
- `ItemParentKey` (SingleLine.Text)
- `ItemType` (SingleLine.Text)

## InputEvent commands

- `Open`: Opens (expands) the drawer.
- `Close`: Closes (collapses) the drawer; only the hamburger stays visible.
- `Toggle`: Toggles the drawer.
- `SetExpanded:<keys>`: Replaces the expanded categories with the comma-separated keys given; clamped to the last key when Multiple is false. Does not raise OnCategoryToggle.

## Parity

Status: verified · Bundle tier: bundled-fluent

AVAILABILITY: NavDrawer, Nav*, Hamburger and AppItem are NOT exported by the 9.46.2 platform react-components (and there is no root @fluentui/react-nav); they exist only in the nested 9.68.0 copy (react-nav 9.4.11), hence bundled delivery (ADR-0002/0004: own FluentProvider with webLightTheme, so host theme changes do NOT propagate; the control does not read the host theme). REAL NAMES (verified): Nav, NavDrawer, NavDrawerHeader, NavDrawerBody, NavDrawerFooter, Hamburger, NavItem, NavCategory, NavCategoryItem, NavSubItemGroup, NavSubItem, NavSectionHeader, NavDivider, AppItem, AppItemStatic, SplitNavItem. Nav is limited to two levels (category > sub-item). Controlled API: NavProps {selectedValue, selectedCategoryValue, openCategories, multiple, density, onNavItemSelect(e,{value,categoryValue}), onNavCategoryItemToggle}; NavDrawerProps adds Drawer props (open, type, size, ...). The control keeps the selected key and drawer open flag in the instance (SelectedKey / IsOpen outputs) and drives selectedValue/open from them. ItemType: item | category | subitem | header | divider, nested through ItemParentKey (one level; deeper descendants are flattened into the category). An 'item' that has children is promoted to a category. HAMBURGER LAYOUT (derived from the installed styles + the Basic/Controlled stories, NOT from Fluent 2 guidance, which was DNS-blocked and not consulted): in both stories the Hamburger sits inside NavDrawerHeader above NavDrawerBody. NavDrawerHeader has paddingInlineStart 14px, paddingBlock 5px; Hamburger is a Button (appearance transparent, border none, Navigation20Filled icon, icon-only medium = min/max width 32px, padding 5px, so the 20px icon starts ~20px from the drawer edge). NavDrawerBody has padding 0 4px 0 10px and NavItem has padding-inline-start 10px (spacingHorizontalMNudge) with a 20px icon slot, so item icons also start 20px from the drawer edge: by arithmetic the hamburger icon and the item icons share the same left inset when the drawer is open. This was derived from CSS values only and NOT confirmed in a browser (jsdom has no layout). COLLAPSED STATE — REAL GAP vs the task's assumption: the package has NO icons-only collapsed rail. NavDrawer is a Drawer; with open=false the inline drawer animates to width 0 and (default unmountOnClose) unmounts its content, so nothing of the Nav, including the header Hamburger, remains visible. The Basic/Controlled stories therefore render a SECOND Hamburger outside the drawer (in the page content) to reopen it (Basic also sets aria-expanded on it). This control does the same: when closed it shows the Hamburger in a 14px-inset / 5px-block wrapper that mirrors NavDrawerHeader's padding so the button does not jump, and the item icons are not shown. Because a Fluent icon rail is not part of v9, an icons-only collapsed mode (as in Fluent 2 design guidance, which could not be consulted) is NOT provided. The drawer is always type=inline: the overlay type is a fixed-position portal over the whole host app and cannot be contained in a PCF frame. Default drawer width is 260px (navItemTokens.defaultDrawerWidth) unless size is set; size is not mapped. CATEGORY EXPANSION: openCategories/onNavCategoryItemToggle are now surfaced (ExpandedKeys output, OnCategoryToggle event, SetExpanded InputEvent command), owned by the control instance the same way SelectedKey/IsOpen already are, rather than held as view-local React state. Matching OnOpenChange's own documented precedent in this same control, OnCategoryToggle fires only for a real user click on a category header; neither the SetExpanded command nor a sub-item selection's auto-expand of its parent category raises it.

## Unmapped Fluent props

- `NavDrawer type='overlay'`: The overlay drawer is a fixed-position portal with a backdrop over the whole host app; it cannot be contained in a PCF control frame. Always inline.
- `Icons-only collapsed rail`: Not provided by Fluent v9 Nav/NavDrawer: a closed NavDrawer has width 0 and unmounts its content. Only the Hamburger remains (rendered outside the drawer).
- `NavDrawer size / position / separator / unmountOnClose / surfaceMotion`: Drawer layout props not needed; default 260px width, start position. Motion slot objects are not expressible in PCF.
- `NavItem/NavSubItem href`: The control never navigates the host page; handle navigation in Power Fx from OnSelect. ItemHref is not read.
- `Nav defaultOpenCategories`: No separate initial-expanded property; categories start collapsed except where SetExpanded or selecting a sub-item expands them.
- `AppItem / AppItemStatic, NavDrawerFooter, SplitNavItem`: Not mapped: no shared dataset ItemType or footer slot; could be added as new ItemType values.
- `Nesting deeper than category > sub-item`: Fluent Nav supports two levels only; descendants deeper than a category's children are flattened into that category's sub-item list.
- `Hamburger / NavDrawerHeader children, Tooltip wrapper, custom slots`: Arbitrary children/slots are not expressible in PCF.
- `ItemIconName`: Only names in the curated icon registry (core/icons.ts, ADR-0003) render; unknown names render no icon. Regular 20px icons only (no filled/regular bundleIcon swap on selection).

---
Generated from `specs/Nav.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
