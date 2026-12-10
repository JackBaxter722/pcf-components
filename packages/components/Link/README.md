# Link

Wraps Fluent UI v9 Link: a reference to data a user can follow by clicking or tapping.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-link-link--default — see `parity/Link.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Content | SingleLine.Text | input | yes | Link text (children). |
| Href | SingleLine.Text | input | no | Native anchor href attribute. LinkSlots.root renders as 'a' by default (Slot<'a','button'|'span'>), so native anchor attributes including href pass through ComponentProps<LinkSlots> — verified in the installed @fluentui/react-link type declarations. |
| Target | SingleLine.Text | input | no | Native anchor target attribute (e.g. _blank), passed through the same way as Href. |
| Appearance | Enum | input | no | Real LinkProps.appearance. |
| Inline | TwoOptions | input | no | Real LinkProps.inline: styling for use alongside other text content. |
| Disabled | TwoOptions | input | no | Real LinkProps.disabled. |
| DisabledFocusable | TwoOptions | input | no | Real LinkProps.disabledFocusable. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSelect | common-event | Raised when the link is activated (click). Raised in addition to native navigation when Href is set. |


## Unmapped Fluent props

_none recorded yet_

---
Generated from `specs/Link.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
