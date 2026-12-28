# KeyValueList

A list of label/value rows (e.g. a details or properties panel) with a per-row copy-to-clipboard button.

Family: Components · Template: dataset · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/KeyValueList.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Orientation | Enum | input | no | Label placement relative to the value. |
| ShowCopyButtons | TwoOptions | input | no | Shows a copy-to-clipboard button on each row. |
| CopyButtonLabel | SingleLine.Text | input | no | Accessible name for a row's copy button. |
| CopiedLabel | SingleLine.Text | input | no | Accessible name shown briefly on a row's copy button right after it's pressed. |
| CopiedKey | SingleLine.Text | output | no | RowKey of the row whose value was last copied. |
| CopiedValue | SingleLine.Text | output | no | Value that was last copied. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnCopy | event | Raised after a row's copy button is pressed (see CopiedKey/CopiedValue). |

## Datasets

### Rows

- `RowKey` (SingleLine.Text)
- `RowLabel` (SingleLine.Text)
- `RowValue` (SingleLine.Text)

## Parity

Status: verified · Bundle tier: icons

Original composite control (no single Fluent Storybook story to verify against; storyIds is correctly empty). Orientation reuses the exact vertical|horizontal enum and label-placement semantics already verified for Textarea's own Orientation (vertical = label above value, horizontal = label beside value); default is horizontal here since a details/properties panel is conventionally label-left/value-right, unlike a form field. The copy button calls navigator.clipboard.writeText (Clipboard API; MDN confirms it needs a secure context and a user gesture, both satisfied by a click handler in an https-served control) and raises OnCopy immediately after initiating the write rather than waiting on its Promise, since the write essentially always succeeds from a direct user gesture and the control has no good UI for a rare async failure; CopiedKey/CopiedValue mirror PageHeader's ActionKey-style 'last thing that happened' output convention. The button swaps from the shared icon registry's Copy20Regular to Checkmark20Regular and its accessible name to CopiedLabel for 1.5s after a click (plain component-local React state, not a PCF output), confirmed against Fluent's own icon-only-button-needs-an-accessible-name pattern already used for Drawer's close button and ProfileCard's icon actions.

## Unmapped Fluent props

- `Per-row copy override`: ShowCopyButtons is a single control-wide toggle; a per-row RowCopyable column was left out to keep the dataset small until a real need for it shows up.

---
Generated from `specs/KeyValueList.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
