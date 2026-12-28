# Drawer

Wraps Fluent UI v9 Drawer (inline variant) with DrawerHeader/DrawerHeaderTitle/DrawerBody. Open state is exposed as IsOpen and driven by Open/InputEvent; content is Body text and/or an Items list.

![Drawer screenshot](../../../docs/screenshots/Drawer.png)

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: components-drawer--inline, components-drawer--with-title, components-drawer--position, components-drawer--size, components-drawer--custom-size, components-drawer--separator — see `parity/Drawer.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: Open, Close, Toggle. |
| Open | TwoOptions | input | no | Controlled open state. Applied when the value changes; IsOpen reflects the live state. |
| Position | Enum | input | no | Edge the drawer is docked to. |
| Size | Enum | input | no | Drawer width: small 320px, medium 592px, large 940px, full 100vw. |
| CustomSize | Whole.None | input | no | Custom drawer width in px. 0 = use Size. |
| Separator | TwoOptions | input | no | Draws a separator line on the inner edge. |
| ShowCloseButton | TwoOptions | input | no | Shows the dismiss button in the header. |
| CloseLabel | SingleLine.Text | input | no | Accessible label of the close button (default 'Close'). |
| Title | SingleLine.Text | input | no | Drawer header title. |
| Body | SingleLine.Text | input | no | Static body text shown above the Items list. |
| UnmountOnClose | TwoOptions | input | no | Removes the drawer content from the DOM when closed (default keeps it, hidden). |
| IsOpen | TwoOptions | output | no | True while the drawer is open. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnDismiss | event | Raised when the header close button is pressed. IsOpen is already false; EventName = Dismiss. |
| OnSelect | common-event | Raised when a non-disabled item is clicked. EventName = Select, EventKey = the item's key, EventValue = its text. |

## Datasets

### Items

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemSecondaryText` (SingleLine.Text)

## InputEvent commands

- `Open`: Opens the drawer.
- `Close`: Closes the drawer (does not raise OnDismiss).
- `Toggle`: Toggles the drawer.

## Parity

Status: verified · Bundle tier: none

Verified against installed react-drawer .d.ts. Real exports: Drawer (type 'inline'|'overlay'), InlineDrawer, OverlayDrawer, DrawerHeader, DrawerHeaderTitle (slots root/heading, plus an `action` slot used for the close button), DrawerHeaderNavigation, DrawerBody, DrawerFooter. The control renders InlineDrawer only (equivalent to Drawer type="inline"). OVERLAY EXCLUDED: OverlayDrawer is built on Dialog and portals to document.body (mountNode) with a modal backdrop and focus trap, which would escape the canvas-app control bounds and cannot be sized/positioned by the PCF container; an inline drawer stays inside the control rectangle, which is what a canvas control can control. Size map from the package styles: small=320px, medium=592px, large=940px, full=100vw (defaults to 'small'). CustomSize (Whole, px) overrides the size by setting the package's own --fui-Drawer--size CSS variable on the root, the same mechanism the 'custom-size' story uses (UNVERIFIED that story text matches; verified only that the variable drives width in useInlineDrawerStyles). 'full' is 100vw, i.e. viewport width, not control width, so it can overflow a canvas control. Position 'bottom' exists in the d.ts but is not offered: the d.ts notes it does not support size, and the task scoped start|end. Open state lives in the control (IsOpen output); the Open input is applied only when it changes, so after a user close Power Fx should set its bound variable false in OnDismiss. The close button renders Fluent's own Dismiss icon (packages/core/icons.ts registry) rather than a literal character, matching Fluent's DrawerHeaderTitle action-button convention. Fluent's real DrawerBestPractices.md (fetched from the microsoft/fluentui repo) confirms InlineDrawer "renders a plain div and does not imply any accessibility semantics by default... consider using role='region' for large page-level drawers"; the control now sets role="region" and aria-labelledby (pointing at the DrawerHeaderTitle) whenever a Title is supplied, giving assistive tech a landmark it otherwise has none of.

## Unmapped Fluent props

- `type='overlay' / OverlayDrawer`: Excluded: portals to document.body with a modal backdrop/focus trap (Dialog based); cannot be bounded by the canvas control (see parityNotes).
- `position='bottom'`: Not offered; scoped to start|end. d.ts: bottom ignores size and uses a custom height.
- `DrawerBody/DrawerHeader/DrawerFooter children`: Arbitrary child slots are not expressible in PCF; content is Body text plus the Items dataset.
- `DrawerHeaderNavigation`: Navigation slot needs arbitrary children; not mapped.
- `DrawerFooter`: Needs arbitrary child buttons; not mapped (use Items/Body or Power Fx controls outside the drawer).
- `surfaceMotion`: Motion slot props are not expressible in PCF.
- `onOpenChange (overlay only)`: Only exists on OverlayDrawer (Dialog props); inline has no such callback. OnDismiss covers the close button.

---
Generated from `specs/Drawer.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
