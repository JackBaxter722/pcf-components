# @fluentui-copilot/react-output-card `v0.13.2`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-output-card/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `OutputCard` | React component | React component exported by @fluentui-copilot/react-output-card. | `export declare const OutputCard: ForwardRefComponent<OutputCardProps>;` |
| `outputCardClassNames` | Style / class names | Style / class names for `outputCard`. | `export declare const outputCardClassNames: SlotClassNames<OutputCardSlots>;` |
| `OutputCardProps` | Props type | OutputCard Props | `export declare type OutputCardProps = ComponentProps<OutputCardSlots> & DesignVersion & { … }` |
| `OutputCardSlots` | Slots type | Slots type describing the slots of `OutputCard`. | `export declare type OutputCardSlots = { … }` |
| `OutputCardState` | State type | State used in rendering OutputCard | `export declare type OutputCardState = ComponentState<OutputCardSlots> & Required<Pick<OutputCardProps, 'isLoading' \| 'mode' \| 'designVersion'>> & { … }` |
| `renderOutputCard_unstable` | Export | Render the final JSX of OutputCard | `export declare const renderOutputCard_unstable: (state: OutputCardState) => JSXElement;` |
| `useOutputCard_unstable` | React hook | Create the state required to render OutputCard. The returned state can be modified with hooks such as useOutputCardStyles_unstable, before being passed to renderOutputCard_unstable. | `export declare const useOutputCard_unstable: (props: OutputCardProps, ref: React_2.Ref<HTMLDivElement>) => OutputCardState;` |
| `useOutputCardStyles_unstable` | React hook | React hook exported by @fluentui-copilot/react-output-card. | `export declare const useOutputCardStyles_unstable: (state: OutputCardState) => OutputCardState;` |

## Field details

#### `OutputCardProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isLoading` | boolean | Yes | `false` | If the card contents are loading. After switching from true to false, the card flair will animate. |
| `mode` | 'canvas' \| 'sidecar' | Yes |  |  |

#### `OutputCardSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'div'> | No |  |  |
| `progress` | Slot<typeof ProgressBar> | Yes |  | Progress bar is currently opt in, but will become opt out in 0.9.0 |

#### `OutputCardState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `flairClassName` | string | No |  |  |
