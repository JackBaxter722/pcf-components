# @fluentui-copilot/react-response-count `v0.2.21`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-response-count/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `renderResponseCount_unstable` | Export | Render the final JSX of ResponseCount | `export declare const renderResponseCount_unstable: (state: ResponseCountState) => JSXElement;` |
| `ResponseCount` | React component | React component exported by @fluentui-copilot/react-response-count. | `export declare const ResponseCount: ForwardRefComponent<ResponseCountProps>;` |
| `responseCountClassNames` | Style / class names | Style / class names for `responseCount`. | `export declare const responseCountClassNames: SlotClassNames<ResponseCountSlots>;` |
| `ResponseCountProps` | Props type | ResponseCount Props | `export declare type ResponseCountProps = ComponentProps<ResponseCountSlots> & { … }` |
| `ResponseCountSlots` | Slots type | Slots type describing the slots of `ResponseCount`. | `export declare type ResponseCountSlots = { … }` |
| `ResponseCountState` | State type | State used in rendering ResponseCount | `export declare type ResponseCountState = ComponentState<ResponseCountSlots> & Required<Pick<ResponseCountProps, 'status'>> & {};` |
| `useResponseCount_unstable` | React hook | Create the state required to render ResponseCount. The returned state can be modified with hooks such as useResponseCountStyles_unstable, before being passed to renderResponseCount_unstable. | `export declare const useResponseCount_unstable: (props: ResponseCountProps, ref: React_2.Ref<HTMLElement>) => ResponseCountState;` |
| `useResponseCountStyles_unstable` | React hook | Apply styling to the ResponseCount slots based on the state | `export declare const useResponseCountStyles_unstable: (state: ResponseCountState) => ResponseCountState;` |

## Field details

#### `ResponseCountProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `status` | 'success' \| 'warning' \| 'danger' | No |  |  |

#### `ResponseCountSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'span'> | No |  |  |
| `indicator` | Slot<'span'> | Yes |  |  |
