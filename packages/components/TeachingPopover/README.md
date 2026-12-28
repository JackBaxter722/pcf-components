# TeachingPopover

Wraps Fluent UI v9 TeachingPopover (bundled, not in the platform library). Single-step mode shows Title/Body with primary/secondary footer buttons; filling the Steps dataset switches to the carousel variant.

![TeachingPopover screenshot](../../../docs/screenshots/TeachingPopover.png)

Family: Components · Template: dataset · Fluent delivery: bundled

Storybook parity: components-teachingpopover--default, components-teachingpopover--appearance-brand, components-teachingpopover--carousel, components-teachingpopover--carousel-brand — see `parity/TeachingPopover.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: Open, Close, Toggle. |
| Open | TwoOptions | input | no | Controlled open state. Applied when the value changes; IsOpen reflects the live state. |
| TriggerLabel | SingleLine.Text | input | no | Text of the trigger button. |
| TriggerAppearance | Enum | input | no | Appearance of the trigger button. |
| HeaderText | SingleLine.Text | input | no | Small header text above the title (e.g. 'Tips'). |
| Title | SingleLine.Text | input | no | Popover title (single-step mode). |
| Body | SingleLine.Text | input | no | Popover body text (single-step mode). |
| PrimaryLabel | SingleLine.Text | input | no | Primary footer button label (single-step mode). Empty = no footer. |
| SecondaryLabel | SingleLine.Text | input | no | Secondary footer button label (single-step mode). |
| Appearance | Enum | input | no | Surface appearance. |
| WithArrow | TwoOptions | input | no | Shows an arrow pointing at the trigger. |
| TrapFocus | TwoOptions | input | no | Keeps keyboard focus inside the surface while open. |
| Position | Enum | input | no | Side of the trigger the surface opens on. |
| Align | Enum | input | no | Alignment along the chosen side (before/after: start = top, end = bottom). |
| Inline | TwoOptions | input | no | Renders the surface in the control's DOM instead of a portal on document.body. |
| PreviousLabel | SingleLine.Text | input | no | Carousel previous button label (default 'Previous'). |
| NextLabel | SingleLine.Text | input | no | Carousel next button label (default 'Next'). |
| InitialStepText | SingleLine.Text | input | no | Carousel previous-button text on the first step (default 'Close'). |
| FinalStepText | SingleLine.Text | input | no | Carousel next-button text on the last step (default 'Finish'). |
| IsOpen | TwoOptions | output | no | True while the popover is open. |
| CurrentStep | SingleLine.Text | output | no | Key of the carousel step currently shown (empty in single-step mode). |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnOpenChange | event | Raised when the user opens/closes the popover (trigger, outside click, Esc, header dismiss, carousel finish); EventValue = 'true'|'false'. |
| OnPrimary | event | Raised when the primary footer button is pressed (popover closes); EventKey = 'primary'. |
| OnSecondary | event | Raised when the secondary footer button is pressed (popover closes); EventKey = 'secondary'. |
| OnStepChange | event | Raised when the carousel step changes; CurrentStep/EventKey hold the new step key. |

## Datasets

### Steps

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemTitle` (SingleLine.Text)

## InputEvent commands

- `Open`: Opens the popover (carousel restarts at the first step).
- `Close`: Closes the popover.
- `Toggle`: Toggles the popover.

## Parity

Status: verified · Bundle tier: bundled-fluent

TeachingPopover is ABSENT from the platform @fluentui/react-components@9.46.2 (grep of its dist/index.d.ts finds no TeachingPopover export), so this control is bundled (ADR-0002) and wraps its tree in its own FluentProvider(webLightTheme). Host theme changes therefore do NOT propagate (ADR-0004); the popover portal inherits this provider's theme (applyStylesToPortals default). Verified exports in the nested 9.68.0: TeachingPopover (= Popover props), TeachingPopoverTrigger, TeachingPopoverSurface, TeachingPopoverHeader (slots root/dismissButton/icon; renders a Lightbulb icon and a dismiss button by default; dismiss calls popover setOpen(false) and refocuses the trigger), TeachingPopoverBody (mediaLength, media slot), TeachingPopoverTitle, TeachingPopoverFooter (footerLayout horizontal|vertical, primary required / secondary optional Button slots), TeachingPopoverCarousel (defaultValue/value/onValueChange/onFinish/announcement), TeachingPopoverCarouselCard (value), TeachingPopoverCarouselFooter (layout, initialStepText, finalStepText, next/previous), TeachingPopoverCarouselNav + TeachingPopoverCarouselNavButton, TeachingPopoverCarouselPageCount. Evidence of divergence from plain Popover (useTeachingPopover.js): withArrow defaults to TRUE and trapFocus defaults to TRUE for TeachingPopover (Popover defaults both false); this control keeps those defaults. Carousel: the final-step button runs onFinish which toggles the popover closed (useTeachingPopoverCarousel.js), so finishing raises OnOpenChange(false); the control drives the carousel in controlled mode (value = CurrentStep) and resets to the first step each time it opens. Mode rule: Steps with >=1 row => carousel (each row = TeachingPopoverCarouselCard with ItemTitle as TeachingPopoverTitle and ItemText as body; Title/Body/Primary/Secondary are ignored); no rows => single step. Primary/Secondary footer buttons close the popover, set IsOpen=false and raise the custom OnPrimary/OnSecondary events (only OnSelect/OnChange may be common events); a footer needs a primary button, so single-step shows the footer only when PrimaryLabel is set. Surface appearance: 'brand' is passed through, 'default' omits the prop. Open state lives in the control (IsOpen); the Open input applies only when it changes (OpenState.syncInput); Open/Close/Toggle InputEvents update IsOpen without raising OnOpenChange, user-driven changes raise OnOpenChange (EventValue 'true'|'false'). Investigated against Popover's own tabIndex/aria-label guidance (PopoverBestPractices.md) since TeachingPopoverSurface delegates to usePopoverSurface_unstable: not applicable here, because TeachingPopoverHeader always renders a real dismiss <button aria-label="dismiss"> by default (useTeachingPopoverHeader.js, renderByDefault: true), so the surface is never actually without focusable content, unlike a bare Popover with no Items.

## Unmapped Fluent props

- `positioning.target / positioningRef (anchor to an external element)`: A PCF control cannot reference another canvas control's DOM; anchors to its own trigger Button.
- `TeachingPopoverTrigger custom child`: Arbitrary trigger elements are not expressible; trigger is a Button.
- `TeachingPopoverBody media slot / mediaLength`: Image/media children are not mapped in this version (a per-step ItemImageUrl could be added).
- `TeachingPopoverHeader icon/dismissButton slots`: Fluent defaults are kept (Lightbulb icon, dismiss button); not customizable.
- `TeachingPopoverFooter footerLayout`: Not exposed; Fluent default (horizontal).
- `TeachingPopoverCarouselFooter layout`: Not exposed; Fluent default (centered).
- `TeachingPopoverCarouselNav/NavButton/PageCount custom rendering`: Render-function children are not expressible; default dot navigation with generated aria-labels.
- `TeachingPopoverCarousel announcement`: Function prop; the control supplies an English 'Step N of M' announcement (not localizable). Without one the package announces nothing (UseCarouselOptions doc).
- `Popover size / openOnHover / closeOnScroll / mouseLeaveDelay / openOnContext / defaultOpen / mountNode`: Not exposed in this version; TeachingPopover is a click-to-open coachmark. Use Inline instead of mountNode.
- `positioning advanced options (offset, fallbackPositions, autoSize, flipBoundary...)`: Only position + align are exposed.
- `children slots of TeachingPopoverBody`: Rich content (links, lists) is not expressible; text only.

---
Generated from `specs/TeachingPopover.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
