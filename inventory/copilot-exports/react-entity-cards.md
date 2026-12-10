# @fluentui-copilot/react-entity-cards `v0.4.8`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-entity-cards/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `createActionColumn` | Function | Function utility exported by @fluentui-copilot/react-entity-cards. | `export declare function createActionColumn<TItem>(options: CreateActionColumnOptions<TItem>): TableColumnDefinition<TItem>;` |
| `CreateActionColumnOptions` | Type | Type from @fluentui-copilot/react-entity-cards. | `export declare interface CreateActionColumnOptions<TItem> extends Partial<TableColumnDefinition<TItem>> { … }` |
| `EntityCard` | React component | React component exported by @fluentui-copilot/react-entity-cards. | `export declare const EntityCard: ForwardRefComponent<EntityCardProps>;` |
| `entityCardClassNames` | Style / class names | Style / class names for `entityCard`. | `export declare const entityCardClassNames: SlotClassNames<EntityCardSlots>;` |
| `EntityCardGrid` | React component | React component exported by @fluentui-copilot/react-entity-cards. | `export declare const EntityCardGrid: ForwardRefComponent<EntityCardGridProps>;` |
| `EntityCardGridActionCell` | React component | React component exported by @fluentui-copilot/react-entity-cards. | `export declare const EntityCardGridActionCell: ForwardRefComponent<EntityCardGridActionCellProps>;` |
| `entityCardGridActionCellClassNames` | Style / class names | Style / class names for `entityCardGridActionCell`. | `export declare const entityCardGridActionCellClassNames: SlotClassNames<EntityCardGridActionCellSlots>;` |
| `EntityCardGridActionCellProps` | Props type | EntityCardGridActionCell Props | `export declare type EntityCardGridActionCellProps = DataGridCellProps & { … }` |
| `EntityCardGridActionCellSlots` | Slots type | Slots type describing the slots of `EntityCardGridActionCell`. | `export declare type EntityCardGridActionCellSlots = { … }` |
| `EntityCardGridActionCellState` | State type | State used in rendering EntityCardGridActionCell | `export declare type EntityCardGridActionCellState = DataGridCellState & Required<Pick<EntityCardGridActionCellProps, 'concealed'>>;` |
| `EntityCardGridProps` | Props type | EntityCardGrid Props | `export declare type EntityCardGridProps = DataGridProps;` |
| `EntityCardGridRow` | React component | React component exported by @fluentui-copilot/react-entity-cards. | `export declare const EntityCardGridRow: ForwardRefComponent<EntityCardGridRowProps>;` |
| `EntityCardGridRowProps` | Props type | EntityCardGridRow Props | `export declare type EntityCardGridRowProps = DataGridRowProps;` |
| `EntityCardGridRowState` | State type | State used in rendering EntityCardGridRow | `export declare type EntityCardGridRowState = DataGridRowState & { … }` |
| `EntityCardGridState` | State type | State used in rendering EntityCardGrid | `export declare type EntityCardGridState = DataGridState;` |
| `EntityCardList` | React component | React component exported by @fluentui-copilot/react-entity-cards. | `export declare const EntityCardList: ForwardRefComponent<EntityCardListProps>;` |
| `entityCardListClassNames` | Style / class names | Style / class names for `entityCardList`. | `export declare const entityCardListClassNames: SlotClassNames<EntityCardListSlots>;` |
| `EntityCardListContext` | Export | Export from @fluentui-copilot/react-entity-cards. | `export declare const EntityCardListContext: Context<EntityCardListContextValue>;` |
| `EntityCardListContextValue` | Type | Type from @fluentui-copilot/react-entity-cards. | `export declare type EntityCardListContextValue = {};` |
| `EntityCardListContextValues` | Type | Type from @fluentui-copilot/react-entity-cards. | `export declare type EntityCardListContextValues = { … }` |
| `EntityCardListProps` | Props type | EntityCardList Props | `export declare type EntityCardListProps = ComponentProps<EntityCardListSlots> & DesignVersion & { … }` |
| `EntityCardListProvider` | Export | Export from @fluentui-copilot/react-entity-cards. | `export declare const EntityCardListProvider: Provider<EntityCardListContextValue> & FC<ProviderProps<EntityCardListContextValue>>;` |
| `EntityCardListSlots` | Slots type | Slots type describing the slots of `EntityCardList`. | `export declare type EntityCardListSlots = { … }` |
| `EntityCardListState` | State type | State used in rendering EntityCardList | `export declare type EntityCardListState = ComponentState<EntityCardListSlots> & Required<Pick<EntityCardListProps, 'designVersion'>>;` |
| `EntityCardProps` | Props type | EntityCard Props | `export declare type EntityCardProps = Omit<ComponentProps<Partial<EntityCardSlots>>, 'content'> & Pick<Partial<EntityCardSlots>, 'content'> & DesignVersion & {…` |
| `EntityCardSlots` | Slots type | Slots type describing the slots of `EntityCard`. | `export declare type EntityCardSlots = { … }` |
| `EntityCardState` | State type | State used in rendering EntityCard | `export declare type EntityCardState = ComponentState<EntityCardSlots> & Required<Pick<EntityCardProps, 'appearance' \| 'orientation' \| 'designVersion'>>;` |
| `EntityDialogCard` | React component | React component exported by @fluentui-copilot/react-entity-cards. | `export declare const EntityDialogCard: ForwardRefComponent<EntityDialogCardProps>;` |
| `entityDialogCardClassNames` | Style / class names | Style / class names for `entityDialogCard`. | `export declare const entityDialogCardClassNames: SlotClassNames<EntityDialogCardSlots>;` |
| `EntityDialogCardProps` | Props type | EntityDialogCard Props | `export declare type EntityDialogCardProps = Omit<ComponentProps<Partial<EntityDialogCardSlots>>, 'content'> & Pick<Partial<EntityDialogCardSlots>, 'content'>;` |
| `EntityDialogCardSlots` | Slots type | Slots type describing the slots of `EntityDialogCard`. | `export declare type EntityDialogCardSlots = { … }` |
| `EntityDialogCardState` | State type | State used in rendering EntityDialogCard | `export declare type EntityDialogCardState = ComponentState<EntityDialogCardSlots>;` |
| `EntityTitle` | React component | React component exported by @fluentui-copilot/react-entity-cards. | `export declare const EntityTitle: ForwardRefComponent<EntityTitleProps>;` |
| `entityTitleClassNames` | Style / class names | Style / class names for `entityTitle`. | `export declare const entityTitleClassNames: SlotClassNames<EntityTitleSlots>;` |
| `EntityTitleProps` | Props type | EntityTitle Props | `export declare type EntityTitleProps = Omit<ComponentProps<Partial<EntityTitleSlots>>, 'children'> & DesignVersion & { … }` |
| `EntityTitleSlots` | Slots type | Slots type describing the slots of `EntityTitle`. | `export declare type EntityTitleSlots = { … }` |
| `EntityTitleState` | State type | State used in rendering EntityTitle | `export declare type EntityTitleState = ComponentState<EntityTitleSlots> & Required<Pick<EntityTitleProps, 'textAlignment' \| 'textPosition' \| 'designVersion'>> …` |
| `EventTitle` | React component | React component exported by @fluentui-copilot/react-entity-cards. | `export declare const EventTitle: ForwardRefComponent<EventTitleProps>;` |
| `eventTitleClassNames` | Style / class names | Style / class names for `eventTitle`. | `export declare const eventTitleClassNames: SlotClassNames<EventTitleSlots>;` |
| `EventTitleProps` | Props type | EventTitle Props | `export declare type EventTitleProps = ComponentProps<EventTitleSlots> & { … }` |
| `EventTitleSlots` | Slots type | Slots type describing the slots of `EventTitle`. | `export declare type EventTitleSlots = { … }` |
| `EventTitleState` | State type | State used in rendering EventTitle | `export declare type EventTitleState = ComponentState<EventTitleSlots> & Required<Pick<EventTitleProps, 'status'>>;` |
| `Insights` | React component | React component exported by @fluentui-copilot/react-entity-cards. | `export declare const Insights: ForwardRefComponent<InsightsProps>;` |
| `InsightsButton` | React component | React component exported by @fluentui-copilot/react-entity-cards. | `export declare const InsightsButton: ForwardRefComponent<InsightsButtonProps>;` |
| `insightsButtonClassNames` | Style / class names | Style / class names for `insightsButton`. | `export declare const insightsButtonClassNames: SlotClassNames<InsightsButtonSlots>;` |
| `InsightsButtonProps` | Props type | InsightsButton Props | `export declare type InsightsButtonProps = ComponentProps<InsightsButtonSlots> & { … }` |
| `InsightsButtonSlots` | Slots type | Slots type describing the slots of `InsightsButton`. | `export declare type InsightsButtonSlots = { … }` |
| `InsightsButtonState` | State type | State used in rendering InsightsButton | `export declare type InsightsButtonState = ComponentState<InsightsButtonSlots> & Required<Pick<InsightsButtonProps, 'selected'>>;` |
| `insightsClassNames` | Style / class names | Style / class names for `insights`. | `export declare const insightsClassNames: SlotClassNames<InsightsSlots>;` |
| `InsightsProps` | Props type | Insights Props | `export declare type InsightsProps = Omit<ComponentProps<InsightsSlots>, 'content'> & Pick<Partial<InsightsSlots>, 'content'>;` |
| `InsightsSlots` | Slots type | Slots type describing the slots of `Insights`. | `export declare type InsightsSlots = { … }` |
| `InsightsState` | State type | State used in rendering Insights | `export declare type InsightsState = ComponentState<InsightsSlots>;` |
| `ReasonMarker` | React component | React component exported by @fluentui-copilot/react-entity-cards. | `export declare const ReasonMarker: ForwardRefComponent<ReasonMarkerProps>;` |
| `reasonMarkerClassNames` | Style / class names | Style / class names for `reasonMarker`. | `export declare const reasonMarkerClassNames: SlotClassNames<ReasonMarkerSlots>;` |
| `ReasonMarkerProps` | Props type | ReasonMarker Props | `export declare type ReasonMarkerProps = Omit<ComponentProps<ReasonMarkerSlots>, 'content'> & Pick<Partial<ReasonMarkerSlots>, 'content'> & { … }` |
| `ReasonMarkerSlots` | Slots type | Slots type describing the slots of `ReasonMarker`. | `export declare type ReasonMarkerSlots = { … }` |
| `ReasonMarkerState` | State type | State used in rendering ReasonMarker | `export declare type ReasonMarkerState = ComponentState<ReasonMarkerSlots> & Required<Pick<ReasonMarkerProps, 'actionAlignment' \| 'iconPosition'>> & { … }` |
| `renderEntityCard_unstable` | Export | Render the final JSX of EntityCard | `export declare const renderEntityCard_unstable: (state: EntityCardState) => JSXElement;` |
| `renderEntityCardGrid_unstable` | Export | Render the final JSX of EntityCardGrid | `export declare const renderEntityCardGrid_unstable: (state: EntityCardGridState, contextValues: DataGridContextValues) => JSXElement;` |
| `renderEntityCardGridActionCell_unstable` | Export | Render the final JSX of EntityCardGridActionCell | `export declare const renderEntityCardGridActionCell_unstable: (state: EntityCardGridActionCellState) => JSXElement;` |
| `renderEntityCardList_unstable` | Export | Render the final JSX of EntityCardList | `export declare const renderEntityCardList_unstable: (state: EntityCardListState, contextValues: EntityCardListContextValues) => JSXElement;` |
| `renderEntityDialogCard_unstable` | Export | Render the final JSX of EntityDialogCard | `export declare const renderEntityDialogCard_unstable: (state: EntityDialogCardState) => JSXElement;` |
| `renderEntityTitle_unstable` | Export | Render the final JSX of EntityTitle | `export declare const renderEntityTitle_unstable: (state: EntityTitleState) => JSXElement;` |
| `renderEventTitle_unstable` | Export | Render the final JSX of EventTitle | `export declare const renderEventTitle_unstable: (state: EventTitleState) => JSXElement;` |
| `renderInsights_unstable` | Export | Render the final JSX of Insights | `export declare const renderInsights_unstable: (state: InsightsState) => JSXElement;` |
| `renderInsightsButton_unstable` | Export | Render the final JSX of InsightsButton | `export declare const renderInsightsButton_unstable: (state: InsightsButtonState) => JSXElement;` |
| `renderReasonMarker_unstable` | Export | Render the final JSX of ReasonMarker | `export declare const renderReasonMarker_unstable: (state: ReasonMarkerState) => JSXElement;` |
| `useEntityCard_unstable` | React hook | Create the state required to render EntityCard. The returned state can be modified with hooks such as useEntityCardStyles_unstable, before being passed to renderEntityCard_unstable. | `export declare const useEntityCard_unstable: (props: EntityCardProps, ref: React_2.Ref<HTMLDivElement>) => EntityCardState;` |
| `useEntityCardContextValues_unstable` | React hook | React hook exported by @fluentui-copilot/react-entity-cards. | `export declare const useEntityCardContextValues_unstable: (state: EntityCardListState) => EntityCardListContextValues;` |
| `useEntityCardGrid_unstable` | React hook | Create the state required to render EntityCardGrid. The returned state can be modified with hooks such as useEntityCardGridStyles_unstable, before being passed to renderEntityCardGrid_unstable. | `export declare const useEntityCardGrid_unstable: (props: EntityCardGridProps, ref: React_2.Ref<HTMLDivElement>) => EntityCardGridState;` |
| `useEntityCardGridActionCell_unstable` | React hook | Create the state required to render EntityCardGridActionCell. The returned state can be modified with hooks such as useEntityCardGridActionCellStyles_unstable, before being passed to renderEntityCardGridActionCell_unstable. | `export declare const useEntityCardGridActionCell_unstable: (props: EntityCardGridActionCellProps, ref: React_2.Ref<HTMLDivElement>) => EntityCardGridActionCell…` |
| `useEntityCardGridActionCellStyles_unstable` | React hook | Apply styling to the EntityCardGridActionCell slots based on the state | `export declare const useEntityCardGridActionCellStyles_unstable: (state: EntityCardGridActionCellState) => EntityCardGridActionCellState;` |
| `useEntityCardGridRowStyles_unstable` | React hook | Apply styling to the EntityCardGridRow slots based on the state | `export declare const useEntityCardGridRowStyles_unstable: (state: EntityCardGridRowState) => EntityCardGridRowState;` |
| `useEntityCardGridStyles_unstable` | React hook | Apply styling to the EntityCardGrid slots based on the state | `export declare const useEntityCardGridStyles_unstable: (state: EntityCardGridState) => EntityCardGridState;` |
| `useEntityCardList_unstable` | React hook | Create the state required to render EntityCardList. The returned state can be modified with hooks such as useEntityCardListStyles_unstable, before being passed to renderEntityCardList_unstable. | `export declare const useEntityCardList_unstable: (props: EntityCardListProps, ref: React_2.Ref<HTMLDivElement>) => EntityCardListState;` |
| `useEntityCardListContext_unstable` | React hook | React hook exported by @fluentui-copilot/react-entity-cards. | `export declare const useEntityCardListContext_unstable: <T>(selector: ContextSelector<EntityCardListContextValue, T>) => T;` |
| `useEntityCardListStyles_unstable` | React hook | Apply styling to the EntityCardList slots based on the state | `export declare const useEntityCardListStyles_unstable: (state: EntityCardListState) => EntityCardListState;` |
| `useEntityCardStyles_unstable` | React hook | Apply styling to the EntityCard slots based on the state | `export declare const useEntityCardStyles_unstable: (state: EntityCardState) => EntityCardState;` |
| `useEntityDialogCard_unstable` | React hook | Create the state required to render EntityDialogCard. The returned state can be modified with hooks such as useEntityDialogCardStyles_unstable, before being passed to renderEntityDialogCard_unstable. | `export declare const useEntityDialogCard_unstable: (props: EntityDialogCardProps, ref: React_2.Ref<HTMLDivElement>) => EntityDialogCardState;` |
| `useEntityDialogCardStyles_unstable` | React hook | Apply styling to the EntityDialogCard slots based on the state | `export declare const useEntityDialogCardStyles_unstable: (state: EntityDialogCardState) => EntityDialogCardState;` |
| `useEntityTitle_unstable` | React hook | Create the state required to render EntityTitle. The returned state can be modified with hooks such as useEntityTitleStyles_unstable, before being passed to renderEntityTitle_unstable. | `export declare const useEntityTitle_unstable: (props: EntityTitleProps, ref: React_2.Ref<HTMLDivElement>) => EntityTitleState;` |
| `useEntityTitleStyles_unstable` | React hook | Apply styling to the EntityTitle slots based on the state | `export declare const useEntityTitleStyles_unstable: (state: EntityTitleState) => EntityTitleState;` |
| `useEventTitle_unstable` | React hook | Create the state required to render EventTitle. The returned state can be modified with hooks such as useEventTitleStyles_unstable, before being passed to renderEventTitle_unstable. | `export declare const useEventTitle_unstable: (props: EventTitleProps, ref: React_2.Ref<HTMLDivElement>) => EventTitleState;` |
| `useEventTitleStyles_unstable` | React hook | Apply styling to the EventTitle slots based on the state | `export declare const useEventTitleStyles_unstable: (state: EventTitleState) => EventTitleState;` |
| `useInsights_unstable` | React hook | Create the state required to render Insights. The returned state can be modified with hooks such as useInsightsStyles_unstable, before being passed to renderInsights_unstable. | `export declare const useInsights_unstable: (props: InsightsProps, ref: React_2.Ref<HTMLDivElement>) => InsightsState;` |
| `useInsightsButton_unstable` | React hook | Create the state required to render InsightsButton. The returned state can be modified with hooks such as useInsightsButtonStyles_unstable, before being passed to renderInsightsButton_unstable. | `export declare const useInsightsButton_unstable: (props: InsightsButtonProps, ref: React_2.Ref<HTMLButtonElement \| HTMLAnchorElement>) => InsightsButtonState;` |
| `useInsightsButtonStyles_unstable` | React hook | Apply styling to the InsightsButton slots based on the state | `export declare const useInsightsButtonStyles_unstable: (state: InsightsButtonState) => InsightsButtonState;` |
| `useInsightsStyles_unstable` | React hook | Apply styling to the Insights slots based on the state | `export declare const useInsightsStyles_unstable: (state: InsightsState) => InsightsState;` |
| `useReasonMarker_unstable` | React hook | Create the state required to render ReasonMarker. The returned state can be modified with hooks such as useReasonMarkerStyles_unstable, before being passed to renderReasonMarker_unstable. | `export declare const useReasonMarker_unstable: (props: ReasonMarkerProps, ref: React_2.Ref<HTMLDivElement>) => ReasonMarkerState;` |
| `useReasonMarkerStyles_unstable` | React hook | Apply styling to the ReasonMarker slots based on the state | `export declare const useReasonMarkerStyles_unstable: (state: ReasonMarkerState) => ReasonMarkerState;` |

## Field details

#### `CreateActionColumnOptions` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `columnId` | TableColumnId | No |  |  |
| `concealed` | boolean | Yes |  |  |
| `width` | string \| number | No |  |  |

#### `EntityCardGridActionCellProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `concealed` | boolean | Yes | `: false` | If the action should be hidden until the row is focused/hovered |

#### `EntityCardGridActionCellSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'div'> | No |  |  |

#### `EntityCardGridRowState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isConcealed` | boolean | No |  |  |

#### `EntityCardListContextValues` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `entityCardList` | EntityCardListContextValue | No |  |  |

#### `EntityCardListProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `arrowNavigationOptions` | UseArrowNavigationGroupOptions | Yes |  | Arrow navigation options. This can be used to customize direction, tab behavior, and memoization. default: { axis: 'horizontal', memorizeCurrent: true } |

#### `EntityCardListSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'div'> | No |  |  |

#### `EntityCardProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `appearance` | 'default' \| 'composable' | Yes | `default` | Appearance to be used for the EntityCard. - `default` - Default appearance where paddings and border are applied. - `composable` - Appearance used when no margin and border are needed. For example, when EntityCard is used inside a Popover. |
| `orientation` | 'horizontal' \| 'vertical' | Yes | `vertical` | The orientation of the card. |

#### `EntityCardSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `reasonMarker` | Slot<'span'> | Yes |  |  |
| `entityTitle` | Slot<'span'> | Yes |  |  |
| `content` | Slot<'span'> | Yes |  |  |
| `insights` | Slot<'span'> | Yes |  |  |
| `actions` | Slot<'span'> | Yes |  |  |

#### `EntityDialogCardSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<typeof DialogSurface>> | No |  |  |
| `body` | NonNullable<Slot<typeof DialogBody>> | No |  |  |
| `header` | Slot<typeof DialogTitle> | Yes |  |  |
| `content` | Slot<typeof DialogContent> | Yes |  |  |
| `actions` | Slot<typeof DialogActions> | Yes |  |  |

#### `EntityTitleProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `textPosition` | 'after' \| 'before' \| 'below' | Yes | `after` | The position of the text relative to the avatar/presence. |
| `textAlignment` | 'center' \| 'start' | Yes | `center` | The vertical alignment of the text relative to the avatar/presence. |

#### `EntityTitleSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `entityWrapper` | Slot<'div'> | Yes |  |  |
| `media` | Slot<'span'> | Yes |  |  |
| `primaryText` | Slot<'h3', 'span' \| 'h1' \| 'h2' \| 'h4' \| 'h5' \| 'h6'> | Yes |  |  |
| `secondaryText` | Slot<'span'> | Yes |  |  |
| `tertiaryText` | Slot<'span'> | Yes |  |  |
| `quaternaryText` | Slot<'span'> | Yes |  |  |
| `concealedActions` | Slot<'span'> | Yes |  |  |
| `actions` | Slot<'span'> | Yes |  |  |

#### `EntityTitleState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isConcealed` | boolean | No |  |  |

#### `EventTitleProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `status` | 'tentative' \| 'accepted' \| 'free' \| 'cancelled' | Yes | `'accepted'` | RSVP Status to display on the left bar |

#### `EventTitleSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `eventTitle` | Slot<'h3', 'span' \| 'h1' \| 'h2' \| 'h4' \| 'h5' \| 'h6'> | Yes |  |  |
| `time` | Slot<'span'> | Yes |  |  |
| `location` | Slot<'span'> | Yes |  |  |
| `people` | Slot<'span'> | Yes |  |  |
| `actions` | Slot<'span'> | Yes |  |  |

#### `InsightsButtonProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `selected` | boolean | Yes | `false` | Whether the InsightsButton is in a selected state or not. Use this when paired with a Popover in order to show the selected styling. This does not change any semantics, only styles. |

#### `InsightsButtonSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<typeof Button>> | No |  |  |

#### `InsightsSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `icon` | Slot<'span'> | Yes |  |  |
| `header` | Slot<'span'> | Yes |  |  |
| `actions` | Slot<'span'> | Yes |  |  |
| `content` | Slot<'span'> | Yes |  |  |

#### `ReasonMarkerProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `actionAlignment` | 'center' \| 'start' | Yes | `start` | The vertical alignment of actions relative to the ReasonMarker. |
| `iconPosition` | 'before' \| 'after' | Yes | `'after'` | Whether the icon appears before or after the avatar. |

#### `ReasonMarkerSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `reasonMarkerWrapper` | Slot<'div'> | Yes |  |  |
| `avatar` | Slot<typeof Avatar> | Yes |  |  |
| `icon` | Slot<'span'> | Yes |  |  |
| `content` | Slot<'span'> | Yes |  |  |
| `concealedActions` | Slot<'span'> | Yes |  |  |
| `actions` | Slot<'span'> | Yes |  |  |

#### `ReasonMarkerState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isConcealed` | boolean | No |  |  |
