# @fluentui-copilot/react-reference `v0.16.7`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-reference/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `Citation` | React component | React component exported by @fluentui-copilot/react-reference. | `export declare const Citation: ForwardRefComponent<CitationProps>;` |
| `citationClassNames` | Style / class names | Style / class names for `citation`. | `export declare const citationClassNames: SlotClassNames<CitationSlots>;` |
| `CitationProps` | Props type | Citation Props | `export declare type CitationProps = ComponentProps<Partial<CitationSlots>> & DesignVersion & { … }` |
| `CitationSlots` | Slots type | Slots type describing the slots of `Citation`. | `export declare type CitationSlots = { … }` |
| `CitationState` | State type | State used in rendering Citation | `export declare type CitationState = ComponentState<CitationSlots> & Required<Pick<CitationProps, 'block' \| 'designVersion'>> & { … }` |
| `generateReferenceCitationPreview` | Export | Function to generate a Citation - Reference pair with correctly wired props. Both the Citation and the Reference act as trigger components to Previews that are also correctly wired by the function. Props can either be passed in to the function or applied directly to the generated components in JSX. A `useReferenceCitationPreview` hook exists that calls this function and memoizes its return value based on the props. You should use the hook when the props used to generate the Citation - Reference pair can change dynamically. If they are static, or in case you wanted to generate multiple pairs within a cycle, you should call `generateReferenceCitationPreview` directly. | `export declare const generateReferenceCitationPreview: ReferenceCitationPreviewGenerator;` |
| `PackagedCitation` | Type | Type from @fluentui-copilot/react-reference. | `export declare type PackagedCitation = React_2.FC<CitationProps>;` |
| `PackagedCitationV2` | Type | **Deprecated — use PackagedCitation.** Type from @fluentui-copilot/react-reference. | `export declare type PackagedCitationV2 = PackagedCitation;` |
| `PackagedPreviewContentProps` | Props type | Props type for the `PackagedPreviewContent` component. | `export declare type PackagedPreviewContentProps = Pick<PreviewMetadataProps, 'icon' \| 'primaryText' \| 'secondaryText' \| 'tertiaryText'> & { … }` |
| `PackagedPreviewContentV2Props` | Props type | **Deprecated — use PackagedPreviewContentProps.** Props type for the `PackagedPreviewContentV2` component. | `export declare type PackagedPreviewContentV2Props = PackagedPreviewContentProps;` |
| `PackagedReference` | Type | Type from @fluentui-copilot/react-reference. | `export declare type PackagedReference = React_2.FC<ReferenceProps>;` |
| `PackagedReferenceV2` | Type | **Deprecated — use PackagedReference.** Type from @fluentui-copilot/react-reference. | `export declare type PackagedReferenceV2 = PackagedReference;` |
| `Reference` | React component | React component exported by @fluentui-copilot/react-reference. | `export declare const Reference: ForwardRefComponent<ReferenceProps>;` |
| `ReferenceCitationPreviewGenerator` | Type | Type from @fluentui-copilot/react-reference. | `export declare type ReferenceCitationPreviewGenerator = (props: ReferenceCitationPreviewGeneratorProps) => { … }` |
| `ReferenceCitationPreviewGeneratorProps` | Props type | Props type for the `ReferenceCitationPreviewGenerator` component. | `export declare type ReferenceCitationPreviewGeneratorProps = { … }` |
| `referenceClassNames` | Style / class names | Style / class names for `reference`. | `export declare const referenceClassNames: SlotClassNames<ReferenceSlots>;` |
| `referenceExtraClassNames` | Style / class names | Style / class names for `referenceExtra`. | `export declare const referenceExtraClassNames: { … }` |
| `ReferenceList` | React component | React component exported by @fluentui-copilot/react-reference. | `export declare const ReferenceList: ForwardRefComponent<ReferenceListProps>;` |
| `referenceListClassNames` | Style / class names | Style / class names for `referenceList`. | `export declare const referenceListClassNames: SlotClassNames<ReferenceListSlots>;` |
| `ReferenceListContext` | Export | Export from @fluentui-copilot/react-reference. | `export declare const ReferenceListContext: Context<ReferenceListContextValue>;` |
| `ReferenceListContextProvider` | Export | Export from @fluentui-copilot/react-reference. | `export declare const ReferenceListContextProvider: Provider<ReferenceListContextValue> & FC<ProviderProps<ReferenceListContextValue>>;` |
| `ReferenceListContextValue` | Type | Context shared between ReferenceList and its children components | `export declare type ReferenceListContextValue = Pick<ReferenceListState, 'areReferencesExpanded' \| 'maxVisibleReferences' \| 'overflowButtonTriggeredViaKeyboard…` |
| `ReferenceListContextValues` | Type | Type from @fluentui-copilot/react-reference. | `export declare type ReferenceListContextValues = { … }` |
| `ReferenceListProps` | Props type | Props type for the `ReferenceList` component. | `export declare type ReferenceListProps = ComponentProps<Partial<ReferenceListSlots>> & { … }` |
| `ReferenceListSlots` | Slots type | Slots type describing the slots of `ReferenceList`. | `export declare type ReferenceListSlots = { … }` |
| `ReferenceListState` | State type | State type for the internal state of `ReferenceList`. | `export declare type ReferenceListState = ComponentState<ReferenceListSlots> & Pick<ReferenceListProps, 'maxVisibleReferences' \| 'minVisibleReferences'> & { … }` |
| `ReferenceListV2` | React component | **Deprecated — use ReferenceList.** React component exported by @fluentui-copilot/react-reference. | `export declare const ReferenceListV2: ForwardRefComponent_2<ReferenceListProps>;` |
| `referenceListV2ClassNames` | Style / class names | **Deprecated — use referenceListClassNames.** Style / class names for `referenceListV2`. | `export declare const referenceListV2ClassNames: SlotClassNames_2<ReferenceListSlots>;` |
| `ReferenceListV2ContextValues` | Type | **Deprecated — use ReferenceListContextValues.** Type from @fluentui-copilot/react-reference. | `export declare type ReferenceListV2ContextValues = ReferenceListContextValues;` |
| `ReferenceListV2Props` | Props type | **Deprecated — use ReferenceListProps.** Props type for the `ReferenceListV2` component. | `export declare type ReferenceListV2Props = ReferenceListProps;` |
| `ReferenceListV2Slots` | Slots type | **Deprecated — use ReferenceListSlots.** Slots type describing the slots of `ReferenceListV2`. | `export declare type ReferenceListV2Slots = ReferenceListSlots;` |
| `ReferenceListV2State` | State type | **Deprecated — use ReferenceListState.** State type for the internal state of `ReferenceListV2`. | `export declare type ReferenceListV2State = ReferenceListState;` |
| `ReferenceOverflowButton` | React component | React component exported by @fluentui-copilot/react-reference. | `export declare const ReferenceOverflowButton: ForwardRefComponent<ReferenceOverflowButtonProps>;` |
| `referenceOverflowButtonClassNames` | Style / class names | Style / class names for `referenceOverflowButton`. | `export declare const referenceOverflowButtonClassNames: SlotClassNames<ReferenceOverflowButtonSlots>;` |
| `ReferenceOverflowButtonProps` | Props type | ReferenceOverflowButton Props | `export declare type ReferenceOverflowButtonProps = ComponentProps<ReferenceOverflowButtonSlots> & DesignVersion & { … }` |
| `ReferenceOverflowButtonSlots` | Slots type | Slots type describing the slots of `ReferenceOverflowButton`. | `export declare type ReferenceOverflowButtonSlots = { … }` |
| `ReferenceOverflowButtonState` | State type | State used in rendering ReferenceOverflowButton | `export declare type ReferenceOverflowButtonState = ComponentState<ReferenceOverflowButtonSlots> & Pick<Required<ReferenceOverflowButtonProps>, 'designVersion'>…` |
| `ReferenceProps` | Props type | Props type for the `Reference` component. | `export declare type ReferenceProps = ComponentProps<Partial<ReferenceSlots>> & DesignVersion & {};` |
| `ReferenceSlots` | Slots type | Slots type describing the slots of `Reference`. | `export declare type ReferenceSlots = { … }` |
| `ReferenceState` | State type | State type for the internal state of `Reference`. | `export declare type ReferenceState = ComponentState<ReferenceSlots> & Required<Pick<ReferenceProps, 'id' \| 'designVersion'>> & Pick<ReferenceListState, 'should…` |
| `ReferenceV2` | React component | **Deprecated — use Reference.** React component exported by @fluentui-copilot/react-reference. | `export declare const ReferenceV2: ForwardRefComponent_2<ReferenceProps>;` |
| `referenceV2ClassNames` | Style / class names | **Deprecated — use referenceClassNames.** Style / class names for `referenceV2`. | `export declare const referenceV2ClassNames: SlotClassNames_2<ReferenceSlots>;` |
| `referenceV2ExtraClassNames` | Style / class names | **Deprecated — use referenceExtraClassNames.** Style / class names for `referenceV2Extra`. | `export declare const referenceV2ExtraClassNames: { … }` |
| `ReferenceV2Props` | Props type | **Deprecated — use ReferenceProps.** Props type for the `ReferenceV2` component. | `export declare type ReferenceV2Props = ReferenceProps;` |
| `ReferenceV2Slots` | Slots type | **Deprecated — use ReferenceSlots.** Slots type describing the slots of `ReferenceV2`. | `export declare type ReferenceV2Slots = ReferenceSlots;` |
| `ReferenceV2State` | State type | **Deprecated — use ReferenceState.** State type for the internal state of `ReferenceV2`. | `export declare type ReferenceV2State = ReferenceState;` |
| `renderCitation_unstable` | Export | Render the final JSX of Citation | `export declare const renderCitation_unstable: (state: CitationState) => JSXElement;` |
| `renderReference_unstable` | Export | Export from @fluentui-copilot/react-reference. | `export declare const renderReference_unstable: (state: ReferenceState) => JSXElement;` |
| `renderReferenceList_unstable` | Export | Render the final JSX of ReferenceList | `export declare const renderReferenceList_unstable: (state: ReferenceListState, contextValues: ReferenceListContextValues) => JSXElement;` |
| `renderReferenceListV2_unstable` | Export | **Deprecated — use renderReferenceList_unstable.** Export from @fluentui-copilot/react-reference. | `export declare const renderReferenceListV2_unstable: (state: ReferenceListState, contextValues: ReferenceListContextValues) => JSXElement;` |
| `renderReferenceOverflowButton_unstable` | Export | Render the final JSX of ReferenceOverflowButton | `export declare const renderReferenceOverflowButton_unstable: (state: ReferenceOverflowButtonState) => JSXElement \| null;` |
| `renderReferenceV2_unstable` | Export | **Deprecated — use renderReference_unstable.** Export from @fluentui-copilot/react-reference. | `export declare const renderReferenceV2_unstable: (state: ReferenceState) => JSXElement;` |
| `useCitation_unstable` | React hook | Create the state required to render Citation. The returned state can be modified with hooks such as useCitationStyles_unstable, before being passed to renderCitation_unstable. | `export declare const useCitation_unstable: (props: CitationProps, ref: React.Ref<HTMLAnchorElement>) => CitationState;` |
| `useCitationStyles_unstable` | React hook | Apply styling to the Citation slots based on the state | `export declare const useCitationStyles_unstable: (state: CitationState) => CitationState;` |
| `useReference_unstable` | React hook | Create the state required to render Reference. The returned state can be modified with hooks such as useReferenceStyles_unstable, before being passed to renderReference_unstable. | `export declare const useReference_unstable: (props: ReferenceProps, ref: React_2.Ref<HTMLButtonElement \| HTMLAnchorElement>) => ReferenceState;` |
| `UseReferenceCitationPreview` | Type | Type from @fluentui-copilot/react-reference. | `export declare type UseReferenceCitationPreview = ReferenceCitationPreviewGenerator;` |
| `useReferenceCitationPreview` | React hook | Hook to generate a Citation - Reference pair with correctly wired props. Both the Citation and the Reference act as trigger components to Previews that are also correctly wired by the hook. Props can either be passed in to the hook or applied directly to the generated components in JSX. This hook internally calls the `generateReferenceCitationPreview` function and memoizes its return value based on the props. You should only use this hook when the props used to generate the Citation - Reference pair can change dynamically. If they are static, or in case you wanted to generate multiple pairs within a cycle, you should call `generateReferenceCitationPreview` directly. | `export declare const useReferenceCitationPreview: UseReferenceCitationPreview;` |
| `UseReferenceCitationPreviewProps` | Props type | Props type for the `UseReferenceCitationPreview` component. | `export declare type UseReferenceCitationPreviewProps = ReferenceCitationPreviewGeneratorProps;` |
| `UseReferenceCitationPreviewV2` | Type | **Deprecated — use UseReferenceCitationPreview.** Type from @fluentui-copilot/react-reference. | `export declare type UseReferenceCitationPreviewV2 = UseReferenceCitationPreview;` |
| `useReferenceCitationPreviewV2` | React hook | **Deprecated — use useReferenceCitationPreview.** React hook exported by @fluentui-copilot/react-reference. | `export declare const useReferenceCitationPreviewV2: ReferenceCitationPreviewGenerator;` |
| `UseReferenceCitationPreviewV2Props` | Props type | **Deprecated — use UseReferenceCitationPreviewProps.** Props type for the `UseReferenceCitationPreviewV2` component. | `export declare type UseReferenceCitationPreviewV2Props = UseReferenceCitationPreviewProps;` |
| `useReferenceList_unstable` | React hook | Create the state required to render ReferenceList. The returned state can be modified with hooks such as useReferenceListStyles_unstable, before being passed to renderReferenceList_unstable. | `export declare const useReferenceList_unstable: (props: ReferenceListProps, ref: React_2.Ref<HTMLDivElement>) => ReferenceListState;` |
| `useReferenceListContext_unstable` | React hook | React hook exported by @fluentui-copilot/react-reference. | `export declare const useReferenceListContext_unstable: <T>(selector: ContextSelector<ReferenceListContextValue, T>) => T;` |
| `useReferenceListStyles_unstable` | React hook | Apply styling to the ReferenceList slots based on the state | `export declare const useReferenceListStyles_unstable: (state: ReferenceListState) => ReferenceListState;` |
| `useReferenceListV2_unstable` | React hook | **Deprecated — use useReferenceList_unstable.** React hook exported by @fluentui-copilot/react-reference. | `export declare const useReferenceListV2_unstable: (props: ReferenceListProps, ref: Ref<HTMLDivElement>) => ReferenceListState;` |
| `useReferenceListV2Styles_unstable` | React hook | **Deprecated — use useReferenceListStyles_unstable.** React hook exported by @fluentui-copilot/react-reference. | `export declare const useReferenceListV2Styles_unstable: (state: ReferenceListState) => ReferenceListState;` |
| `useReferenceOverflowButton_unstable` | React hook | Create the state required to render ReferenceOverflowButton. The returned state can be modified with hooks such as useReferenceOverflowButtonStyles_unstable, before being passed to renderReferenceOverflowButton_unstable. | `export declare const useReferenceOverflowButton_unstable: (props: ReferenceOverflowButtonProps, ref: React_2.Ref<HTMLButtonElement>) => ReferenceOverflowButton…` |
| `useReferenceOverflowButtonStyles_unstable` | React hook | Apply styling to the ReferenceOverflowButton slots based on the state | `export declare const useReferenceOverflowButtonStyles_unstable: (state: ReferenceOverflowButtonState) => ReferenceOverflowButtonState;` |
| `useReferenceStyles_unstable` | React hook | Apply styling to the Reference slots based on the state | `export declare const useReferenceStyles_unstable: (state: ReferenceState) => ReferenceState;` |
| `useReferenceV2_unstable` | React hook | **Deprecated — use useReference_unstable.** React hook exported by @fluentui-copilot/react-reference. | `export declare const useReferenceV2_unstable: (props: ReferenceProps, ref: Ref<HTMLAnchorElement \| HTMLButtonElement>) => ReferenceState;` |
| `useReferenceV2Styles_unstable` | React hook | **Deprecated — use useReferenceStyles_unstable.** React hook exported by @fluentui-copilot/react-reference. | `export declare const useReferenceV2Styles_unstable: (state: ReferenceState) => ReferenceState;` |

## Field details

#### `CitationProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `referenceHref` | string | Yes |  | HREF to the associated `Reference`. |
| `block` | boolean | Yes |  | Whether the citation is a block citation and has no built in margins. Citations are inline by default with margins to separate them from inline text. |

#### `CitationSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'a'>> | No |  | The root slot. |

#### `CitationState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isPopoverLocked` | boolean | No |  |  |

#### `PackagedPreviewContentProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `content` | React_2.ReactNode | Yes |  |  |

#### `ReferenceCitationPreviewGenerator` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `Citation` | PackagedCitation | No |  |  |
| `Reference` | PackagedReference | No |  |  |

#### `ReferenceCitationPreviewGeneratorProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `citationPreviewProps` | Omit<PreviewProps, 'children'> & Partial<Pick<PreviewProps, 'children'>> | Yes |  |  |
| `citationPreviewSurfaceProps` | PreviewSurfaceProps | Yes |  |  |
| `citationProps` | CitationProps | Yes |  |  |
| `index` | number | No |  |  |
| `previewContentProps` | PackagedPreviewContentProps | Yes |  |  |
| `previewHeaderProps` | PreviewHeaderProps | Yes |  |  |
| `referencePreviewProps` | Omit<PreviewProps, 'children'> & Partial<Pick<PreviewProps, 'children'>> | Yes |  |  |
| `referencePreviewSurfaceProps` | PreviewSurfaceProps | Yes |  |  |
| `referenceProps` | ReferenceProps | Yes |  |  |
| `sensitivityLabelProps` | SensitivityLabelProps | Yes |  |  |

#### `referenceExtraClassNames` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `graphicChild` | string | No |  |  |

#### `ReferenceListContextValues` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `referenceList` | ReferenceListContextValue | No |  |  |

#### `ReferenceListProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `maxVisibleReferences` | number | Yes | `undefined` | The maximum number of references to display before the overflow button is shown even if there is enough space available to show more. If not set, the overflow functionality will be disabled. If this value is less than `minVisibleReferences`, then `minVisibleReferences` will take precedence. |
| `minVisibleReferences` | number | Yes | `undefined` | The minimum number of references to always show before overflowing. If this value exceeds the number of references, the overflow functionality will be disabled. If this value is greater than `maxVisibleReferences`, then this will take precedence. |

#### `ReferenceListSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  | The root of the component that contains the list of references. |
| `arrowableRegion` | NonNullable<Slot<'div'>> | No |  | The region that contains the references and is used for arrow navigation. |
| `showMoreButton` | Slot<'span'> | Yes |  | A space containing a button that expands the list of references. This slot is only rendered when the list of references is collapsed. |
| `showLessButton` | Slot<'span'> | Yes |  | A space containing a button that collapses the list of references. This slot is only rendered when the list of references is expanded. |

#### `ReferenceListState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `areReferencesExpanded` | boolean | No |  |  |
| `overflowButtonTriggeredViaKeyboard` | React.MutableRefObject<boolean> | No |  |  |
| `referenceListRef` | React.RefObject<HTMLDivElement \| null> | No |  |  |
| `shouldUseOverflow` | boolean | No |  |  |
| `totalReferencesCount` | number | No |  |  |

#### `ReferenceOverflowButtonProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | string \| ((overflowCount: number) => React.ReactNode) | Yes |  | The text that is displayed inside of the overflow button. This text is only displayed when `children` has not been passed to the component. If a string is passed, that is what is rendered verbatim. If a callback is passed, the callback is called with the number of items that are overflowing, and the result of the callback is rendered. |

#### `ReferenceOverflowButtonSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'button'> | No |  | The root of the component that renders the overflow button. |

#### `ReferenceOverflowButtonState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `id` | string | No |  |  |
| `shouldRenderOverflowButton` | boolean | No |  |  |

#### `ReferenceSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'button', 'a'>> | No |  | The root of the component that renders the reference as either a button or an anchor element. |
| `citation` | Slot<'span'> | Yes |  | The number of the citation this reference corresponds to. |
| `divider` | Slot<'span'> | Yes |  | A divider that visually separates the citation from the content of the reference. |
| `content` | Slot<'span'> | Yes |  | A space containing the content of the reference, which goes into an ellipsis if it overflows. |
| `graphic` | Slot<'span'> | Yes |  | A space within the content slot where a graphic such as an icon or an image can be displayed before the rest of the content. |

#### `referenceV2ExtraClassNames` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `graphicChild` | string | No |  |  |
