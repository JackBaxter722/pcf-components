# @fluentui-copilot/react-feedback-buttons `v0.12.7`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-feedback-buttons/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `FeedbackButtons` | React component | React component exported by @fluentui-copilot/react-feedback-buttons. | `export declare const FeedbackButtons: ForwardRefComponent<FeedbackButtonsProps>;` |
| `feedbackButtonsClassNames` | Style / class names | Style / class names for `feedbackButtons`. | `export declare const feedbackButtonsClassNames: SlotClassNames<FeedbackButtonsSlots>;` |
| `FeedbackButtonsProps` | Props type | FeedbackButtons Props | `export declare type FeedbackButtonsProps = ComponentProps<FeedbackButtonsSlots> & CopilotMode & { … }` |
| `FeedbackButtonsSlots` | Slots type | Slots type describing the slots of `FeedbackButtons`. | `export declare type FeedbackButtonsSlots = { … }` |
| `FeedbackButtonsState` | State type | State used in rendering FeedbackButtons | `export declare type FeedbackButtonsState = ComponentState<FeedbackButtonsSlots> & Pick<FeedbackButtonsProps, 'selected'> & Required<Pick<FeedbackButtonsProps, …` |
| `renderFeedbackButtons_unstable` | Export | Render the final JSX of FeedbackButtons | `export declare const renderFeedbackButtons_unstable: (state: FeedbackButtonsState) => JSXElement;` |
| `TooltipComponent` | Type | Type from @fluentui-copilot/react-feedback-buttons. | `export declare type TooltipComponent = React.FunctionComponent<Partial<TooltipProps>>;` |
| `useFeedbackButtons_unstable` | React hook | Create the state required to render FeedbackButtons. The returned state can be modified with hooks such as useFeedbackButtonsStyles_unstable, before being passed to renderFeedbackButtons_unstable. | `export declare const useFeedbackButtons_unstable: (props: FeedbackButtonsProps, ref: React_2.Ref<HTMLDivElement>) => FeedbackButtonsState;` |
| `useFeedbackButtonsStyles_unstable` | React hook | React hook exported by @fluentui-copilot/react-feedback-buttons. | `export declare const useFeedbackButtonsStyles_unstable: (state: FeedbackButtonsState) => FeedbackButtonsState;` |

## Field details

#### `FeedbackButtonsProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `disabled` | boolean | Yes |  |  |
| `selected` | 'positive' \| 'negative' | Yes |  |  |

#### `FeedbackButtonsSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'div'> | No |  |  |
| `positiveFeedbackButton` | Slot<typeof Button> | Yes |  |  |
| `positiveFeedbackTooltip` | Slot<TooltipComponent> | Yes |  |  |
| `negativeFeedbackButton` | Slot<typeof Button> | Yes |  |  |
| `negativeFeedbackTooltip` | Slot<TooltipComponent> | Yes |  |  |
