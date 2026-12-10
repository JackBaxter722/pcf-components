# Text

Wraps Fluent UI v9 Text: the typography/styling abstraction component.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-text-text--default — see `parity/Text.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Content | Multiple | input | yes | Text content (children). |
| Align | Enum | input | no | Real TextProps.align, verified in the installed @fluentui/react-text type declarations. |
| Size | Enum | input | no | Real TextProps.size (100|200|300|400|500|600|700|800|900|1000); PCF Enum values must be strings, the index.ts converts back to a number. |
| Weight | Enum | input | no | Real TextProps.weight. |
| Font | Enum | input | no | Real TextProps.font. |
| Italic | TwoOptions | input | no | Real TextProps.italic. |
| Underline | TwoOptions | input | no | Real TextProps.underline. |
| Strikethrough | TwoOptions | input | no | Real TextProps.strikethrough. |
| Block | TwoOptions | input | no | Real TextProps.block: applies a block display for the content. |
| Truncate | TwoOptions | input | no | Real TextProps.truncate (only takes effect with Block/wrap=false, per Fluent docs). |
| Wrap | TwoOptions | input | no | Real TextProps.wrap. |

## Events

| Name | Manifest element | Description |
|---|---|---|
_none declared_


## Unmapped Fluent props

- `Body1/Body1Strong/.../Title1/Title2/Title3/LargeTitle/Display preset components`: These are thin wrapper exports over the same Text with fixed size/weight/font presets (TextPresetProps = Omit<TextProps,'font'|'size'|'weight'>); fully reproducible by setting Size/Weight/Font directly on this control, so not separately wrapped.

---
Generated from `specs/Text.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
