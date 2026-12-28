# MessageBar

Wraps a single Fluent UI v9 MessageBar/MessageBarBody/MessageBarTitle/MessageBarActions as a bound notification, driven by plain Text/Title/Intent properties instead of a dataset. Place one control instance per message; Visible/InputEvent control it the same way Open/InputEvent control Dialog, Drawer and Popover.

![MessageBar screenshot](../../../docs/screenshots/MessageBar.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-messagebar--default, components-messagebar--intent, components-messagebar--manual-layout, components-messagebar--shape, components-messagebar--actions, components-messagebar--dismiss, components-messagebar--animation — see `parity/MessageBar.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: Show, Hide, Toggle. |
| Visible | TwoOptions | input | no | Controlled visible state. Applied when the value changes; IsVisible reflects the live state. |
| Intent | Enum | input | no | Message intent (color/icon). |
| Title | SingleLine.Text | input | no | Message title. |
| Text | SingleLine.Text | input | yes | Message body text. |
| ActionLabel | SingleLine.Text | input | no | Action button text; hidden when empty. |
| Href | SingleLine.Text | input | no | Value passed through EventValue when the action button is pressed; the control never navigates the host page itself. |
| Dismissible | TwoOptions | input | no | Shows a dismiss button that raises OnDismiss and hides the message. |
| DismissLabel | SingleLine.Text | input | no | Accessible label of the dismiss button (default 'Dismiss'). |
| Layout | Enum | input | no | Message layout (auto reflows between single and multi line). |
| Shape | Enum | input | no | Corner shape of the message. |
| Politeness | Enum | input | no | ARIA live politeness; auto = polite for info, assertive for other intents. |
| IsVisible | TwoOptions | output | no | True while the message is visible. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event (Href on OnSelect). |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when the action button is pressed; EventValue = Href. |
| OnDismiss | event | Raised when the dismiss button is pressed. The message hides; IsVisible becomes false. |


## InputEvent commands

- `Show`: Shows the message.
- `Hide`: Hides the message (does not raise OnDismiss).
- `Toggle`: Toggles the message's visibility.

## Parity

Status: verified · Bundle tier: none

Changed from a Messages dataset (one control instance stacking many rows) to a single bound message (one control instance per message), at explicit request - a message bar is conceptually one piece of status for one place in a layout, not a repeating list, and every other Fluent control in this repo that models a single transient/stateful thing (Dialog, Drawer, Popover, TeachingPopover) already uses the same controlled Open/InputEvent + core/openState.ts pattern used here as Visible/InputEvent, rather than a dataset. A canvas maker who wants several messages stacked places several control instances (each still wrapped in its own single-item MessageBarGroup, so the exit-only animate transition on dismiss is unchanged) rather than rows of one dataset control. Re-verified against installed react-message-bar .d.ts: MessageBarProps {intent: info|success|warning|error (default info), layout: auto|multiline|singleline (default auto), shape: rounded|square (default rounded), politeness: assertive|polite}, MessageBarGroupProps {animate: 'exit-only'|'both' (default exit-only)}, MessageBarActions' containerAction slot (used for the dismiss button) and MessageBarTitle/MessageBarBody taking text are all unchanged from the prior dataset-shaped verification. useMessageBar defaults politeness to 'polite' for info and 'assertive' for the other intents (read from useMessageBar.js); Politeness=auto keeps that. Dismiss hides the message locally (so the exit animation runs) and raises OnDismiss; Power Fx is expected to set Visible=false (the same contract Dialog's OnDismiss/OnCancel already has for Open). The action button is a text Button in MessageBarActions: it only renders when ActionLabel is set, raises OnSelect (EventValue = Href or empty) and never navigates the host page. The dismiss button uses a text '✕' glyph instead of an icon import (ADR-0003 size tier none).

## Unmapped Fluent props

- `MessageBar icon slot`: Intent icon is rendered by Fluent itself; custom icon override needs a slot element.
- `MessageBar bottomReflowSpacer slot`: Internal layout slot; not expressible in PCF.
- `MessageBarBody/Title/Actions arbitrary children`: Free-form children (links, multiple buttons) are not expressible; one action button + optional dismiss only.
- `MessageBarActions containerAction slot (custom)`: Used internally for the dismiss button only.
- `Link inside MessageBarBody`: Inline links in body text are not supported; use the action button (ActionLabel/Href).
- `MessageBarGroup stacking several distinct messages in one control instance`: Replaced by placing one control instance per message (see parityNotes); MessageBarGroup still wraps each instance's single message so the exit-only animate transition on dismiss is unchanged.

---
Generated from `specs/MessageBar.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
