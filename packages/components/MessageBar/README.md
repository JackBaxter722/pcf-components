# MessageBar

Wraps Fluent UI v9 MessageBar/MessageBarBody/MessageBarTitle/MessageBarActions inside a MessageBarGroup, driven by a Messages dataset (intent, title, body, optional action and dismiss).

![MessageBar screenshot](../../../docs/screenshots/MessageBar.png)

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: components-messagebar--default, components-messagebar--intent, components-messagebar--manual-layout, components-messagebar--shape, components-messagebar--actions, components-messagebar--dismiss, components-messagebar--animation — see `parity/MessageBar.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: ResetDismissed. |
| Layout | Enum | input | no | Message layout (auto reflows between single and multi line). |
| Shape | Enum | input | no | Corner shape of each message. |
| Politeness | Enum | input | no | ARIA live politeness; auto = polite for info, assertive for other intents. |
| Animate | Enum | input | no | Which transitions MessageBarGroup animates. |
| DismissLabel | SingleLine.Text | input | no | Accessible label of the dismiss button (default 'Dismiss'). |
| DismissedKeys | SingleLine.Text | output | no | Comma-joined keys dismissed by the user since load or the last ResetDismissed. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when a message's action button is pressed; EventKey = message key, EventValue = ItemHref. |
| OnDismiss | event | Raised when a message is dismissed; DismissedKeys already includes EventKey. |

## Datasets

### Messages

- `ItemKey` (SingleLine.Text)
- `ItemText` (SingleLine.Text)
- `ItemType` (SingleLine.Text)
- `ItemHref` (SingleLine.Text)
- `ItemTitle` (SingleLine.Text)
- `ItemActionLabel` (SingleLine.Text)
- `ItemDismissible` (TwoOptions)

## InputEvent commands

- `ResetDismissed`: Clears the dismissed-keys list so previously dismissed rows show again.

## Parity

Status: verified · Bundle tier: none

Verified against installed react-message-bar .d.ts: MessageBarProps {intent: info|success|warning|error (default info), layout: auto|multiline|singleline (default auto), shape: rounded|square (default rounded), politeness: assertive|polite}, MessageBarGroupProps {animate: 'exit-only'|'both' (default exit-only), children keyed ReactElement[]}, MessageBarActions has a containerAction slot (used for the dismiss button) and MessageBarTitle/MessageBarBody take text. useMessageBar defaults politeness to 'polite' for info and 'assertive' for the other intents (read from useMessageBar.js) and delivers it through useAnnounce (a screen-reader announcement, not an aria-live attribute on the element, so it is not DOM-testable in jsdom); Politeness=auto keeps that. ItemDismissible defaults to false when the column is unmapped or empty. Each dataset row is one keyed MessageBar so MessageBarGroup can stack and animate them. Unknown/empty ItemType falls back to info. Dismiss hides the row locally (so the exit animation runs), appends its key to DismissedKeys (comma-joined, accumulating for the control lifetime) and raises OnDismiss with EventKey; Power Fx is expected to remove the row from its source table. A key that is dismissed stays hidden even if the source later re-adds it until the ResetDismissed InputEvent is sent; keys containing commas make DismissedKeys ambiguous (use EventKey instead). The action button is a text Button in MessageBarActions: it only renders when ItemActionLabel is set, raises OnSelect (EventKey = row key, EventValue = ItemHref or empty) and never navigates the host page. The dismiss button uses a text '✕' glyph instead of an icon import (ADR-0003 size tier none). Fluent 2 guidance site was not consultable (DNS-blocked), so divergence vs. guidance was not assessed.

## Unmapped Fluent props

- `MessageBar icon slot`: Intent icon is rendered by Fluent itself; custom icon override needs a slot element.
- `MessageBar bottomReflowSpacer slot`: Internal layout slot; not expressible in PCF.
- `MessageBarBody/Title/Actions arbitrary children`: Free-form children (links, multiple buttons) are not expressible; one action button + optional dismiss only.
- `MessageBarActions containerAction slot (custom)`: Used internally for the dismiss button only.
- `Link inside MessageBarBody`: Inline links in body text are not supported; use the action button (ItemActionLabel/ItemHref).

---
Generated from `specs/MessageBar.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
