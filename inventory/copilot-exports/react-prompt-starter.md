# @fluentui-copilot/react-prompt-starter `v0.10.9`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-prompt-starter/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `PromptStarter` | React component | **Deprecated — Use PromptStarterV2 instead..** Deprecated on 10/21/2025 | `export declare const PromptStarter: ForwardRefComponent<PromptStarterProps>;` |
| `promptStarterClassNames` | Style / class names | Style / class names for `promptStarter`. | `export declare const promptStarterClassNames: SlotClassNames<PromptStarterSlots>;` |
| `PromptStarterList` | React component | React component exported by @fluentui-copilot/react-prompt-starter. | `export declare const PromptStarterList: ForwardRefComponent<PromptStarterListProps>;` |
| `promptStarterListClassNames` | Style / class names | Style / class names for `promptStarterList`. | `export declare const promptStarterListClassNames: SlotClassNames<PromptStarterListSlots>;` |
| `PromptStarterListProps` | Props type | PromptStarterList Props | `export declare type PromptStarterListProps = ComponentProps<Partial<PromptStarterListSlots>, 'gridWrapper'> & DesignVersion & { … }` |
| `PromptStarterListSlots` | Slots type | Slots type describing the slots of `PromptStarterList`. | `export declare type PromptStarterListSlots = { … }` |
| `PromptStarterListState` | State type | State used in rendering PromptStarterList | `export declare type PromptStarterListState = ComponentState<PromptStarterListSlots> & Required<Pick<PromptStarterListProps, 'designVersion'>> & { … }` |
| `PromptStarterProps` | Props type | **Deprecated — Use PromptStarterV2 instead..** PromptStarter Props Deprecated on 10/21/2025 | `export declare type PromptStarterProps = ComponentProps<PromptStarterSlots> & DesignVersion & {};` |
| `PromptStarterSlots` | Slots type | **Deprecated — Use PromptStarterV2 instead..** Deprecated on 10/21/2025 | `export declare type PromptStarterSlots = { … }` |
| `PromptStarterState` | State type | **Deprecated — Use PromptStarterV2 instead..** State used in rendering PromptStarter Deprecated on 10/21/2025 | `export declare type PromptStarterState = ComponentState<PromptStarterSlots> & Pick<Required<PromptStarterProps>, 'designVersion'>;` |
| `PromptStarterV2` | React component | React component exported by @fluentui-copilot/react-prompt-starter. | `export declare const PromptStarterV2: ForwardRefComponent<PromptStarterV2Props>;` |
| `promptStarterV2ClassNames` | Style / class names | Style / class names for `promptStarterV2`. | `export declare const promptStarterV2ClassNames: SlotClassNames<PromptStarterV2Slots>;` |
| `PromptStarterV2Props` | Props type | PromptStarter Props | `export declare type PromptStarterV2Props = Omit<ComponentProps<PromptStarterV2Slots>, 'disabled'>;` |
| `PromptStarterV2Slots` | Slots type | Slots type describing the slots of `PromptStarterV2`. | `export declare type PromptStarterV2Slots = { … }` |
| `PromptStarterV2State` | State type | State used in rendering PromptStarter | `export declare type PromptStarterV2State = ComponentState<PromptStarterV2Slots> & { … }` |
| `renderPromptStarter_unstable` | Export | **Deprecated — Use PromptStarterV2 instead..** Deprecated on 10/21/2025 | `export declare const renderPromptStarter_unstable: (state: PromptStarterState) => JSXElement;` |
| `renderPromptStarterList_unstable` | Export | Render the final JSX of PromptStarterList | `export declare const renderPromptStarterList_unstable: (state: PromptStarterListState, contextValue: PromptStarterListContextValue) => JSXElement;` |
| `renderPromptStarterV2_unstable` | Export | Export from @fluentui-copilot/react-prompt-starter. | `export declare const renderPromptStarterV2_unstable: (state: PromptStarterV2State) => JSXElement;` |
| `usePromptStarter_unstable` | React hook | **Deprecated — Use PromptStarterV2 instead..** Create the state required to render PromptStarter. The returned state can be modified with hooks such as usePromptStarterStyles_unstable, before being passed to renderPromptStarter_unstable. Deprecated on 10/21/2025 | `export declare const usePromptStarter_unstable: (props: PromptStarterProps, ref: React.Ref<HTMLButtonElement>) => PromptStarterState;` |
| `usePromptStarterList_unstable` | React hook | Create the state required to render PromptStarterList. The returned state can be modified with hooks such as usePromptStarterListStyles_unstable, before being passed to renderPromptStarterList_unstable. | `export declare const usePromptStarterList_unstable: (props: PromptStarterListProps, ref: React_2.Ref<HTMLDivElement>) => PromptStarterListState;` |
| `usePromptStarterListStyles_unstable` | React hook | Apply styling to the PromptStarterList slots based on the state | `export declare const usePromptStarterListStyles_unstable: (state: PromptStarterListState) => PromptStarterListState;` |
| `usePromptStarterStyles_unstable` | React hook | **Deprecated — Use PromptStarterV2 instead..** Deprecated on 10/21/2025 | `export declare const usePromptStarterStyles_unstable: (state: PromptStarterState) => PromptStarterState;` |
| `usePromptStarterV2_unstable` | React hook | Create the state required to render PromptStarter. The returned state can be modified with hooks such as usePromptStarterStyles_unstable, before being passed to renderPromptStarter_unstable. | `export declare const usePromptStarterV2_unstable: (props: PromptStarterV2Props, ref: React.Ref<HTMLDivElement>) => PromptStarterV2State;` |
| `usePromptStarterV2Styles_unstable` | React hook | React hook exported by @fluentui-copilot/react-prompt-starter. | `export declare const usePromptStarterV2Styles_unstable: (state: PromptStarterV2State) => PromptStarterV2State;` |

## Field details

#### `PromptStarterListProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `defaultExpanded` | boolean | Yes | `false` | Uncontrolled initial value for the expanded prop. |
| `isExpanded` | boolean | Yes |  | Controls whether the PromptStarterList is expanded. |
| `onExpandedChange` | (event: React.MouseEvent<HTMLElement>, data: { isExpanded: boolean; }) => void | Yes |  | Callback to execute when the expanded state changes. |
| `expandButtonLabel` | string | Yes |  | Text for the expand button when the list is collapsed. default: "Show more" |
| `collapseButtonLabel` | string | Yes |  | Text for the expand button when the list is expanded. default: "Show less" |
| `arrowNavigationOptions` | UseArrowNavigationGroupOptions | Yes |  | Arrow navigation options. This can be used to customize Tabster's direction, tab behavior, and memoization options. default: { axis: 'horizontal', memorizeCurrent: true } |
| `animateOnMount` | boolean | Yes | `true` | Whether to animate the entrance of its items when it first mounts. |
| `visibleRows` | number | Yes | `1` | The number of rows that are visible in the two and three column layouts. In the one column layout, there will always be three visible PromptStarters. |

#### `PromptStarterListSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `gridWrapper` | NonNullable<Slot<'div'>> | No |  |  |
| `actions` | Slot<'span'> | Yes |  |  |
| `expandButton` | Slot<typeof Button> | Yes |  |  |

#### `PromptStarterListState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `numberOfColumns` | number | No |  |  |
| `isExpanded` | boolean | Yes |  |  |

#### `PromptStarterSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'button'> | No |  |  |
| `icon` | NonNullable<Slot<'span'>> | No |  |  |
| `category` | NonNullable<Slot<'span'>> | No |  |  |
| `prompt` | Slot<'span'> | Yes |  |  |
| `badge` | Slot<BadgeProps> | Yes |  |  |

#### `PromptStarterV2Slots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `primaryAction` | NonNullable<Slot<'button'>> | No |  |  |
| `icon` | Slot<'span'> | Yes |  |  |
| `category` | Slot<'span'> | Yes |  |  |
| `prompt` | NonNullable<Slot<'span'>> | No |  |  |
| `reasonMarker` | Slot<'span'> | Yes |  |  |
| `actions` | Slot<'span'> | Yes |  |  |

#### `PromptStarterV2State` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isSingleColumn` | boolean | Yes |  |  |
