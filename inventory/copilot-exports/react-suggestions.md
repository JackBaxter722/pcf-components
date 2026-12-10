# @fluentui-copilot/react-suggestions `v0.13.7`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-suggestions/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `renderSuggestionList_unstable` | Export | Render the final JSX of SuggestionList | `export declare const renderSuggestionList_unstable: (state: SuggestionListState) => JSXElement;` |
| `Suggestion` | React component | React component exported by @fluentui-copilot/react-suggestions. | `export declare const Suggestion: ForwardRefComponent<SuggestionProps>;` |
| `suggestionClassNames` | Style / class names | Style / class names for `suggestion`. | `export declare const suggestionClassNames: SlotClassNames<ButtonSlots>;` |
| `SuggestionList` | React component | React component exported by @fluentui-copilot/react-suggestions. | `export declare const SuggestionList: ForwardRefComponent<SuggestionListProps>;` |
| `suggestionListClassNames` | Style / class names | Style / class names for `suggestionList`. | `export declare const suggestionListClassNames: SlotClassNames<SuggestionListSlots>;` |
| `SuggestionListProps` | Props type | SuggestionList Props | `export declare type SuggestionListProps = ComponentProps<SuggestionListSlots> & { … }` |
| `SuggestionListSlots` | Slots type | Slots type describing the slots of `SuggestionList`. | `export declare type SuggestionListSlots = { … }` |
| `SuggestionListState` | State type | State used in rendering SuggestionList | `export declare type SuggestionListState = ComponentState<SuggestionListSlots> & Required<Pick<SuggestionListProps, 'horizontalAlignment'>>;` |
| `SuggestionProps` | Props type | Props type for the `Suggestion` component. | `export declare type SuggestionProps = CopilotMode & DesignVersion & ComponentProps<SuggestionSlots> & Omit<ButtonProps, keyof ButtonSlots>;` |
| `SuggestionSlots` | Slots type | Slots type describing the slots of `Suggestion`. | `export declare type SuggestionSlots = ButtonSlots;` |
| `SuggestionState` | State type | State type for the internal state of `Suggestion`. | `export declare type SuggestionState = ComponentState<SuggestionSlots> & Required<Pick<SuggestionProps, 'mode' \| 'designVersion'>> & Omit<ButtonState, keyof But…` |
| `TooltipComponent` | Type | Type from @fluentui-copilot/react-suggestions. | `export declare type TooltipComponent = React.FunctionComponent<Partial<TooltipProps>>;` |
| `useSuggestion_unstable` | React hook | React hook exported by @fluentui-copilot/react-suggestions. | `export declare const useSuggestion_unstable: (props: SuggestionProps, ref: React.Ref<HTMLButtonElement \| HTMLAnchorElement>) => SuggestionState;` |
| `useSuggestionList_unstable` | React hook | Create the state required to render SuggestionList. The returned state can be modified with hooks such as useSuggestionListStyles_unstable, before being passed to renderSuggestionList_unstable. | `export declare const useSuggestionList_unstable: (props: SuggestionListProps, ref: React.Ref<HTMLDivElement>) => SuggestionListState;` |
| `useSuggestionListStyles_unstable` | React hook | Apply styling to the SuggestionList slots based on the state | `export declare const useSuggestionListStyles_unstable: (state: SuggestionListState) => SuggestionListState;` |
| `useSuggestionStyles_unstable` | React hook | React hook exported by @fluentui-copilot/react-suggestions. | `export declare const useSuggestionStyles_unstable: (state: SuggestionState) => SuggestionState;` |

## Field details

#### `SuggestionListProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `horizontalAlignment` | 'start' \| 'end' | Yes | `'end'` | The horizontal alignment of the SuggestionsList. |

#### `SuggestionListSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'div'> | No |  |  |
| `action` | Slot<'span'> | Yes |  |  |
