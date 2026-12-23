# Popover

Wraps Fluent UI v9 Popover/PopoverTrigger/PopoverSurface. The control renders its own trigger Button; the surface shows Title/Body text and an optional list of action buttons (Items).

![Popover screenshot](../../../docs/screenshots/Popover.png)

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: components-popover--default, components-popover--appearance, components-popover--with-arrow, components-popover--trapping-focus, components-popover--controlling-open-and-close, components-popover--anchor-to-custom-target — see `parity/Popover.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: Open, Close, Toggle. |
| Open | TwoOptions | input | no | Controlled open state. Applied when the value changes; IsOpen reflects the live state. |
| TriggerLabel | SingleLine.Text | input | no | Text of the trigger button. |
| TriggerAppearance | Enum | input | no | Appearance of the trigger button. |
| Title | SingleLine.Text | input | no | Bold heading inside the popover surface. |
| Body | SingleLine.Text | input | no | Body text inside the popover surface. |
| Position | Enum | input | no | Side of the trigger the surface opens on. |
| Align | Enum | input | no | Alignment along the chosen side (before/after: start = top, end = bottom). |
| Appearance | Enum | input | no | Surface appearance. |
| Size | Enum | input | no | Surface padding and arrow size. |
| WithArrow | TwoOptions | input | no | Shows an arrow pointing at the trigger. |
| TrapFocus | TwoOptions | input | no | Keeps keyboard focus inside the surface while open. |
| Inline | TwoOptions | input | no | Renders the surface in the control's DOM instead of a portal on document.body. |
| OpenOnHover | TwoOptions | input | no | Opens on pointer hover as well as click. |
| CloseOnScroll | TwoOptions | input | no | Closes when the page scrolls outside the surface. |
| IsOpen | TwoOptions | output | no | True while the popover is open. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when an Items action is chosen; EventKey = item key, EventValue = item text. The popover closes. |
| OnOpenChange | event | Raised when the user opens/closes the popover; IsOpen already holds the new value, EventValue = 'true'|'false'. |

## Datasets

### Items

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemDisabled` (TwoOptions)

## InputEvent commands

- `Open`: Opens the popover.
- `Close`: Closes the popover.
- `Toggle`: Toggles the popover.

## Parity

Status: verified · Bundle tier: none

Verified against installed react-popover .d.ts. PopoverProps: appearance (brand|inverted, default undefined = standard), size small|medium|large (default medium), withArrow, trapFocus, inline (portal on document.body unless true), open/defaultOpen/onOpenChange(e, {open}), openOnHover, openOnContext, mouseLeaveDelay, closeOnScroll, closeOnIframeFocus, positioning, mountNode. PopoverTrigger takes a single child (a Button here) and PopoverSurface a div. positioning uses react-positioning: Position = above|below|before|after, Alignment = top|bottom|start|end|center. Position/Align are separate properties: for above/below, Align start|center|end maps directly; for before/after (a vertical side) start is mapped to 'top' and end to 'bottom'. Open state lives in the control (IsOpen); Open input is applied only when it changes (OpenState.syncInput) so a user close is not undone by an unchanged bound variable; set it back in OnOpenChange. Every user-driven open/close (trigger click, outside click, Esc, hover) goes through onOpenChange -> IsOpen + OnOpenChange (EventName 'OpenChange', EventValue 'true'|'false'). InputEvent Open/Close/Toggle update IsOpen without raising OnOpenChange. Choosing an Items action closes the popover, sets EventKey/EventValue (item text) and raises OnSelect. ANCHORING LIMITATION: PopoverTrigger wraps a child element, and the alternative (positioning.target / positioningRef) needs a DOM element or virtual element; a PCF control only controls its own DOM, so the popover always anchors to the control's own trigger Button. Fluent 2 guidance site was not consultable (DNS-blocked), so divergence vs. guidance was not assessed.

## Unmapped Fluent props

- `positioning.target / positioningRef (anchor to an external element)`: Needs a DOM element or virtual element; a PCF control cannot reference other canvas controls' DOM. The popover anchors to its own trigger Button only.
- `PopoverTrigger custom child`: Arbitrary trigger elements are not expressible; trigger is a Button (TriggerLabel/TriggerAppearance).
- `PopoverSurface children`: Free-form child content is not expressible; surface shows Title/Body/Items only.
- `positioning offset/fallbackPositions/autoSize/flipBoundary/overflowBoundary/pinned/strategy/coverTarget/matchTargetSize etc.`: Advanced positioning options not exposed; only position + align.
- `positioning shorthand with arrowPadding`: Not exposed.
- `defaultOpen`: Superseded by controlled Open input.
- `openOnContext`: Needs a right-click target element; not meaningful for a self-contained trigger button.
- `mouseLeaveDelay / closeOnIframeFocus`: Not exposed; Fluent defaults apply.
- `mountNode`: A DOM node cannot be passed from Power Apps; use Inline instead.
- `onOpenChange event object`: Only the open flag is surfaced (EventValue).

---
Generated from `specs/Popover.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
