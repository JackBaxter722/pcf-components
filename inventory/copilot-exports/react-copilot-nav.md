# @fluentui-copilot/react-copilot-nav `v0.1.5`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-copilot-nav/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `CompletedStatusIcon` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const CompletedStatusIcon: React_2.ForwardRefExoticComponent<Omit<FluentIconsProps, "ref"> & React_2.RefAttributes<SVGSVGElement>>;` |
| `CopilotNavCategory` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const CopilotNavCategory: ForwardRefComponent<CopilotNavCategoryProps>;` |
| `CopilotNavCategoryItem` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const CopilotNavCategoryItem: ForwardRefComponent<CopilotNavCategoryItemProps>;` |
| `copilotNavCategoryItemClassNames` | Style / class names | Style / class names for `copilotNavCategoryItem`. | `export declare const copilotNavCategoryItemClassNames: Partial<SlotClassNames<CopilotNavCategoryItemSlots>>;` |
| `CopilotNavCategoryItemProps` | Props type | CopilotNavCategoryItem Props | `export declare type CopilotNavCategoryItemProps = ComponentProps<Partial<CopilotNavCategoryItemSlots>> & Omit<NavCategoryItemProps, keyof NavCategoryItemSlots>…` |
| `CopilotNavCategoryItemSlots` | Slots type | Slots type describing the slots of `CopilotNavCategoryItem`. | `export declare type CopilotNavCategoryItemSlots = NavCategoryItemSlots;` |
| `CopilotNavCategoryItemState` | State type | State used in rendering CopilotNavCategoryItem | `export declare type CopilotNavCategoryItemState = ComponentState<CopilotNavCategoryItemSlots> & Omit<NavCategoryItemState, keyof NavCategoryItemSlots>;` |
| `CopilotNavCategoryProps` | Props type | CopilotNavCategory Props | `export declare type CopilotNavCategoryProps = NavCategoryProps;` |
| `CopilotNavCategoryState` | State type | State used in rendering CopilotNavCategory | `export declare type CopilotNavCategoryState = NavCategoryState;` |
| `CopilotNavDrawer` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const CopilotNavDrawer: ForwardRefComponent<CopilotNavDrawerProps>;` |
| `CopilotNavDrawerBody` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const CopilotNavDrawerBody: ForwardRefComponent<CopilotNavDrawerBodyProps>;` |
| `copilotNavDrawerBodyClassNames` | Style / class names | Style / class names for `copilotNavDrawerBody`. | `export declare const copilotNavDrawerBodyClassNames: SlotClassNames<CopilotNavDrawerBodySlots>;` |
| `CopilotNavDrawerBodyProps` | Props type | CopilotNavDrawerBody Props | `export declare type CopilotNavDrawerBodyProps = ComponentProps<CopilotNavDrawerBodySlots> & Omit<NavDrawerBodyProps, keyof NavDrawerBodySlots>;` |
| `CopilotNavDrawerBodySlots` | Slots type | Slots type describing the slots of `CopilotNavDrawerBody`. | `export declare type CopilotNavDrawerBodySlots = NavDrawerBodySlots;` |
| `CopilotNavDrawerBodyState` | State type | State used in rendering CopilotNavDrawerBody | `export declare type CopilotNavDrawerBodyState = ComponentState<CopilotNavDrawerBodySlots> & Omit<NavDrawerBodyState, keyof NavDrawerBodySlots>;` |
| `copilotNavDrawerClassNames` | Style / class names | Style / class names for `copilotNavDrawer`. | `export declare const copilotNavDrawerClassNames: SlotClassNames<CopilotNavDrawerSlots>;` |
| `CopilotNavDrawerFooter` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const CopilotNavDrawerFooter: ForwardRefComponent<CopilotNavDrawerFooterProps>;` |
| `copilotNavDrawerFooterClassNames` | Style / class names | Style / class names for `copilotNavDrawerFooter`. | `export declare const copilotNavDrawerFooterClassNames: SlotClassNames<CopilotNavDrawerFooterSlots>;` |
| `CopilotNavDrawerFooterProps` | Props type | CopilotNavDrawerFooter Props | `export declare type CopilotNavDrawerFooterProps = ComponentProps<CopilotNavDrawerFooterSlots> & Omit<NavDrawerFooterProps, keyof NavDrawerFooterSlots>;` |
| `CopilotNavDrawerFooterSlots` | Slots type | Slots type describing the slots of `CopilotNavDrawerFooter`. | `export declare type CopilotNavDrawerFooterSlots = NavDrawerFooterSlots;` |
| `CopilotNavDrawerFooterState` | State type | State used in rendering CopilotNavDrawerFooter | `export declare type CopilotNavDrawerFooterState = ComponentState<CopilotNavDrawerFooterSlots> & Omit<NavDrawerFooterState, keyof NavDrawerFooterSlots>;` |
| `CopilotNavDrawerHeader` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const CopilotNavDrawerHeader: ForwardRefComponent<CopilotNavDrawerHeaderProps>;` |
| `copilotNavDrawerHeaderClassNames` | Style / class names | Style / class names for `copilotNavDrawerHeader`. | `export declare const copilotNavDrawerHeaderClassNames: SlotClassNames<CopilotNavDrawerHeaderSlots>;` |
| `CopilotNavDrawerHeaderProps` | Props type | CopilotNavDrawerHeader Props | `export declare type CopilotNavDrawerHeaderProps = ComponentProps<CopilotNavDrawerHeaderSlots> & Omit<NavDrawerHeaderProps, keyof NavDrawerHeaderSlots>;` |
| `CopilotNavDrawerHeaderSlots` | Slots type | Slots type describing the slots of `CopilotNavDrawerHeader`. | `export declare type CopilotNavDrawerHeaderSlots = NavDrawerHeaderSlots;` |
| `CopilotNavDrawerHeaderState` | State type | State used in rendering CopilotNavDrawerHeader | `export declare type CopilotNavDrawerHeaderState = ComponentState<CopilotNavDrawerHeaderSlots> & Omit<NavDrawerHeaderState, keyof NavDrawerHeaderSlots>;` |
| `CopilotNavDrawerProps` | Props type | CopilotNavDrawer Props We use a copy-pasted version of the NavDrawerProps due to the union OverlayDrawerProps \| InlineDrawerProps being too complicated to represent. Issue: https://github.com/microsoft/fluentui/issues/34651 | `export declare type CopilotNavDrawerProps = ComponentProps<CopilotNavDrawerSlots> & DrawerProps & Omit<NavProps, 'density'> & { … }` |
| `CopilotNavDrawerSlots` | Slots type | Slots type describing the slots of `CopilotNavDrawer`. | `export declare type CopilotNavDrawerSlots = NavDrawerSlots;` |
| `CopilotNavDrawerState` | State type | State used in rendering CopilotNavDrawer | `export declare type CopilotNavDrawerState = ComponentState<CopilotNavDrawerSlots> & Omit<NavDrawerState, keyof NavDrawerSlots>;` |
| `CopilotNavFilterTag` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const CopilotNavFilterTag: ForwardRefComponent<CopilotNavFilterTagProps>;` |
| `copilotNavFilterTagClassNames` | Style / class names | Style / class names for `copilotNavFilterTag`. | `export declare const copilotNavFilterTagClassNames: SlotClassNames<TagSlots>;` |
| `CopilotNavFilterTagProps` | Props type | Props type for the `CopilotNavFilterTag` component. | `export declare type CopilotNavFilterTagProps = Omit<TagProps, keyof ComponentProps<CopilotNavFilterTagSlots>> & ComponentProps<Partial<CopilotNavFilterTagSlots…` |
| `CopilotNavFilterTagSlots` | Slots type | Slots type describing the slots of `CopilotNavFilterTag`. | `export declare type CopilotNavFilterTagSlots = TagSlots;` |
| `CopilotNavFilterTagState` | State type | State type for the internal state of `CopilotNavFilterTag`. | `export declare type CopilotNavFilterTagState = Omit<TagState, keyof ComponentState<CopilotNavFilterTagSlots>> & ComponentState<CopilotNavFilterTagSlots>;` |
| `CopilotNavItem` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const CopilotNavItem: ForwardRefComponent<CopilotNavItemProps>;` |
| `copilotNavItemClassNames` | Style / class names | Style / class names for `copilotNavItem`. | `export declare const copilotNavItemClassNames: SlotClassNames<CopilotNavItemSlots>;` |
| `CopilotNavItemProps` | Props type | CopilotNavItem Props | `export declare type CopilotNavItemProps = ComponentProps<CopilotNavItemSlots> & Omit<NavItemProps, keyof CopilotNavItemSlots> & { … }` |
| `CopilotNavItemSlots` | Slots type | Slots type describing the slots of `CopilotNavItem`. | `export declare type CopilotNavItemSlots = NavItemSlots;` |
| `CopilotNavItemState` | State type | State used in rendering CopilotNavItem | `export declare type CopilotNavItemState = ComponentState<CopilotNavItemSlots> & Omit<NavItemState, keyof CopilotNavItemSlots> & Pick<CopilotNavItemProps, 'leve…` |
| `CopilotNavSubItem` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const CopilotNavSubItem: ForwardRefComponent<CopilotNavSubItemProps>;` |
| `copilotNavSubItemClassNames` | Style / class names | Style / class names for `copilotNavSubItem`. | `export declare const copilotNavSubItemClassNames: SlotClassNames<CopilotNavSubItemSlots>;` |
| `CopilotNavSubItemGroup` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const CopilotNavSubItemGroup: ForwardRefComponent<CopilotNavSubItemGroupProps>;` |
| `copilotNavSubItemGroupClassNames` | Style / class names | Style / class names for `copilotNavSubItemGroup`. | `export declare const copilotNavSubItemGroupClassNames: SlotClassNames<Omit<CopilotNavSubItemGroupSlots, 'collapseMotion'>>;` |
| `CopilotNavSubItemGroupProps` | Props type | CopilotNavSubItemGroup Props | `export declare type CopilotNavSubItemGroupProps = ComponentProps<CopilotNavSubItemGroupSlots> & Omit<NavSubItemGroupProps, keyof CopilotNavSubItemGroupSlots>;` |
| `CopilotNavSubItemGroupSlots` | Slots type | Slots type describing the slots of `CopilotNavSubItemGroup`. | `export declare type CopilotNavSubItemGroupSlots = NavSubItemGroupSlots & { … }` |
| `CopilotNavSubItemGroupState` | State type | State used in rendering CopilotNavSubItemGroup | `export declare type CopilotNavSubItemGroupState = ComponentState<CopilotNavSubItemGroupSlots> & Omit<NavSubItemGroupState, keyof CopilotNavSubItemGroupSlots>;` |
| `CopilotNavSubItemProps` | Props type | CopilotNavSubItem Props | `export declare type CopilotNavSubItemProps = ComponentProps<CopilotNavSubItemSlots> & Omit<NavSubItemProps, keyof NavSubItemSlots> & { … }` |
| `CopilotNavSubItemSlots` | Slots type | Slots type describing the slots of `CopilotNavSubItem`. | `export declare type CopilotNavSubItemSlots = NavSubItemSlots & { … }` |
| `CopilotNavSubItemState` | State type | State used in rendering CopilotNavSubItem | `export declare type CopilotNavSubItemState = ComponentState<CopilotNavSubItemSlots> & Omit<NavSubItemState, keyof NavSubItemSlots> & Required<Pick<CopilotNavSu…` |
| `ErrorStatusIcon` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const ErrorStatusIcon: React_2.ForwardRefExoticComponent<Omit<FluentIconsProps, "ref"> & React_2.RefAttributes<SVGSVGElement>>;` |
| `NeedsInputStatusIcon` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const NeedsInputStatusIcon: React_2.ForwardRefExoticComponent<Omit<FluentIconsProps, "ref"> & React_2.RefAttributes<SVGSVGElement>>;` |
| `PausedStatusIcon` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const PausedStatusIcon: React_2.ForwardRefExoticComponent<Omit<FluentIconsProps, "ref"> & React_2.RefAttributes<SVGSVGElement>>;` |
| `ProactiveReplyStatusIcon` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const ProactiveReplyStatusIcon: React_2.ForwardRefExoticComponent<Omit<FluentIconsProps, "ref"> & React_2.RefAttributes<SVGSVGElement>>;` |
| `renderCopilotNavCategory_unstable` | Export | Render the final JSX of CopilotNavCategory | `export declare const renderCopilotNavCategory_unstable: (state: CopilotNavCategoryState, contextValues: NavCategoryContextValues) => JSXElement;` |
| `renderCopilotNavCategoryItem_unstable` | Export | Render the final JSX of CopilotNavCategoryItem | `export declare const renderCopilotNavCategoryItem_unstable: (state: CopilotNavCategoryItemState, contextValues: NavCategoryItemContextValues) => JSXElement;` |
| `renderCopilotNavDrawer_unstable` | Export | Render the final JSX of CopilotNavDrawer | `export declare const renderCopilotNavDrawer_unstable: (state: CopilotNavDrawerState, contextValues: NavContextValues) => JSXElement;` |
| `renderCopilotNavDrawerBody_unstable` | Export | Render the final JSX of CopilotNavDrawerBody | `export declare const renderCopilotNavDrawerBody_unstable: (state: CopilotNavDrawerBodyState) => JSXElement;` |
| `renderCopilotNavDrawerFooter_unstable` | Export | Render the final JSX of CopilotNavDrawerFooter | `export declare const renderCopilotNavDrawerFooter_unstable: (state: CopilotNavDrawerFooterState) => JSXElement;` |
| `renderCopilotNavDrawerHeader_unstable` | Export | Render the final JSX of CopilotNavDrawerHeader | `export declare const renderCopilotNavDrawerHeader_unstable: (state: CopilotNavDrawerHeaderState) => JSXElement;` |
| `renderCopilotNavFilterTag_unstable` | Export | Render the final JSX of CopilotNavFilterTag | `export declare const renderCopilotNavFilterTag_unstable: (state: CopilotNavFilterTagState) => JSXElement;` |
| `renderCopilotNavItem_unstable` | Export | Render the final JSX of CopilotNavItem | `export declare const renderCopilotNavItem_unstable: (state: CopilotNavItemState) => JSXElement;` |
| `renderCopilotNavSubItem_unstable` | Export | Render the final JSX of CopilotNavSubItem | `export declare const renderCopilotNavSubItem_unstable: (state: CopilotNavSubItemState) => JSXElement;` |
| `renderCopilotNavSubItemGroup_unstable` | Export | Render the final JSX of CopilotNavSubItemGroup | `export declare const renderCopilotNavSubItemGroup_unstable: (state: CopilotNavSubItemGroupState) => JSXElement;` |
| `renderSplitCopilotNavCategoryItem_unstable` | Export | Render the final JSX of SplitCopilotNavCategoryItem | `export declare const renderSplitCopilotNavCategoryItem_unstable: (state: SplitCopilotNavCategoryItemState, contextValues: NavCategoryItemContextValues_2) => JS…` |
| `renderSplitCopilotNavItem_unstable` | Export | Render the final JSX of SplitCopilotNavItem | `export declare const renderSplitCopilotNavItem_unstable: (state: SplitCopilotNavItemState) => JSXElement;` |
| `RunningStatusIcon` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const RunningStatusIcon: React_2.ForwardRefExoticComponent<Omit<FluentIconsProps, "ref"> & React_2.RefAttributes<SVGSVGElement>>;` |
| `SplitCopilotNavCategoryItem` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const SplitCopilotNavCategoryItem: ForwardRefComponent<SplitCopilotNavCategoryItemProps>;` |
| `splitCopilotNavCategoryItemClassNames` | Style / class names | Style / class names for `splitCopilotNavCategoryItem`. | `export declare const splitCopilotNavCategoryItemClassNames: SlotClassNames<Omit<SplitCopilotNavCategoryItemSlots, 'actionButtonTooltip' \| 'expandIconTooltip'>>;` |
| `SplitCopilotNavCategoryItemProps` | Props type | SplitCopilotNavCategoryItem Props | `export declare type SplitCopilotNavCategoryItemProps = ComponentProps<Partial<SplitCopilotNavCategoryItemSlots>> & { … }` |
| `SplitCopilotNavCategoryItemSlots` | Slots type | Slots type describing the slots of `SplitCopilotNavCategoryItem`. | `export declare type SplitCopilotNavCategoryItemSlots = { … }` |
| `SplitCopilotNavCategoryItemState` | State type | State used in rendering SplitCopilotNavCategoryItem | `export declare type SplitCopilotNavCategoryItemState = ComponentState<SplitCopilotNavCategoryItemSlots> & NavCategoryItemContextValue & Pick<SplitCopilotNavCat…` |
| `SplitCopilotNavItem` | React component | React component exported by @fluentui-copilot/react-copilot-nav. | `export declare const SplitCopilotNavItem: ForwardRefComponent<SplitCopilotNavItemProps>;` |
| `splitCopilotNavItemClassNames` | Style / class names | Style / class names for `splitCopilotNavItem`. | `export declare const splitCopilotNavItemClassNames: SlotClassNames<Omit<SplitCopilotNavItemSlots, 'actionButtonTooltip' \| 'menuButtonTooltip' \| 'toggleButtonTo…` |
| `SplitCopilotNavItemProps` | Props type | SplitCopilotNavItem Props | `export declare type SplitCopilotNavItemProps = ComponentProps<SplitCopilotNavItemSlots> & Omit<SplitNavItemProps, keyof SplitNavItemSlots> & { … }` |
| `SplitCopilotNavItemSlots` | Slots type | Slots type describing the slots of `SplitCopilotNavItem`. | `export declare type SplitCopilotNavItemSlots = Omit<SplitNavItemSlots, 'navItem'> & { … }` |
| `SplitCopilotNavItemState` | State type | State used in rendering SplitCopilotNavItem | `export declare type SplitCopilotNavItemState = ComponentState<SplitCopilotNavItemSlots> & Omit<SplitNavItemState, keyof SplitNavItemSlots> & Pick<SplitCopilotN…` |
| `useCopilotNavCategory_unstable` | React hook | Create the state required to render CopilotNavCategory. The returned state can be modified with hooks such as useCopilotNavCategoryStyles_unstable, before being passed to renderCopilotNavCategory_unstable. | `export declare const useCopilotNavCategory_unstable: (props: CopilotNavCategoryProps, ref: React_2.Ref<HTMLDivElement>) => CopilotNavCategoryState;` |
| `useCopilotNavCategoryItem_unstable` | React hook | Create the state required to render CopilotNavCategoryItem. The returned state can be modified with hooks such as useCopilotNavCategoryItemStyles_unstable, before being passed to renderCopilotNavCategoryItem_unstable. | `export declare const useCopilotNavCategoryItem_unstable: (props: CopilotNavCategoryItemProps, ref: React_2.Ref<HTMLButtonElement>) => CopilotNavCategoryItemSta…` |
| `useCopilotNavCategoryItemStyles_unstable` | React hook | Apply styling to the CopilotNavCategoryItem slots based on the state | `export declare const useCopilotNavCategoryItemStyles_unstable: (state: CopilotNavCategoryItemState) => CopilotNavCategoryItemState;` |
| `useCopilotNavDrawer_unstable` | React hook | Create the state required to render CopilotNavDrawer. The returned state can be modified with hooks such as useCopilotNavDrawerStyles_unstable, before being passed to renderCopilotNavDrawer_unstable. | `export declare const useCopilotNavDrawer_unstable: (props: CopilotNavDrawerProps, ref: React_2.Ref<HTMLDivElement>) => CopilotNavDrawerState;` |
| `useCopilotNavDrawerBody_unstable` | React hook | Create the state required to render CopilotNavDrawerBody. The returned state can be modified with hooks such as useCopilotNavDrawerBodyStyles_unstable, before being passed to renderCopilotNavDrawerBody_unstable. | `export declare const useCopilotNavDrawerBody_unstable: (props: CopilotNavDrawerBodyProps, ref: React_2.Ref<HTMLDivElement>) => CopilotNavDrawerBodyState;` |
| `useCopilotNavDrawerBodyStyles_unstable` | React hook | Apply styling to the CopilotNavDrawerBody slots based on the state | `export declare const useCopilotNavDrawerBodyStyles_unstable: (state: CopilotNavDrawerBodyState) => CopilotNavDrawerBodyState;` |
| `useCopilotNavDrawerFooter_unstable` | React hook | Create the state required to render CopilotNavDrawerFooter. The returned state can be modified with hooks such as useCopilotNavDrawerFooterStyles_unstable, before being passed to renderCopilotNavDrawerFooter_unstable. | `export declare const useCopilotNavDrawerFooter_unstable: (props: CopilotNavDrawerFooterProps, ref: React_2.Ref<HTMLElement>) => CopilotNavDrawerFooterState;` |
| `useCopilotNavDrawerFooterStyles_unstable` | React hook | Apply styling to the CopilotNavDrawerFooter slots based on the state | `export declare const useCopilotNavDrawerFooterStyles_unstable: (state: CopilotNavDrawerFooterState) => CopilotNavDrawerFooterState;` |
| `useCopilotNavDrawerHeader_unstable` | React hook | Create the state required to render CopilotNavDrawerHeader. The returned state can be modified with hooks such as useCopilotNavDrawerHeaderStyles_unstable, before being passed to renderCopilotNavDrawerHeader_unstable. | `export declare const useCopilotNavDrawerHeader_unstable: (props: CopilotNavDrawerHeaderProps, ref: React_2.Ref<HTMLElement>) => CopilotNavDrawerHeaderState;` |
| `useCopilotNavDrawerHeaderStyles_unstable` | React hook | Apply styling to the CopilotNavDrawerHeader slots based on the state | `export declare const useCopilotNavDrawerHeaderStyles_unstable: (state: CopilotNavDrawerHeaderState) => CopilotNavDrawerHeaderState;` |
| `useCopilotNavDrawerStyles_unstable` | React hook | Apply styling to the CopilotNavDrawer slots based on the state | `export declare const useCopilotNavDrawerStyles_unstable: (state: CopilotNavDrawerState) => CopilotNavDrawerState;` |
| `useCopilotNavFilterTag_unstable` | React hook | Create the state required to render CopilotNavFilterTag. The returned state can be modified with hooks such as useCopilotNavFilterTagStyles_unstable, before being passed to renderCopilotNavFilterTag_unstable. | `export declare const useCopilotNavFilterTag_unstable: (props: CopilotNavFilterTagProps, ref: React_2.Ref<HTMLSpanElement \| HTMLButtonElement>) => CopilotNavFil…` |
| `useCopilotNavFilterTagStyles_unstable` | React hook | React hook exported by @fluentui-copilot/react-copilot-nav. | `export declare const useCopilotNavFilterTagStyles_unstable: (state: CopilotNavFilterTagState) => CopilotNavFilterTagState;` |
| `useCopilotNavItem_unstable` | React hook | Create the state required to render CopilotNavItem. The returned state can be modified with hooks such as useCopilotNavItemStyles_unstable, before being passed to renderCopilotNavItem_unstable. | `export declare const useCopilotNavItem_unstable: (props: CopilotNavItemProps, ref: React_2.Ref<HTMLButtonElement \| HTMLAnchorElement>) => CopilotNavItemState;` |
| `useCopilotNavItemStyles_unstable` | React hook | Apply styling to the CopilotNavItem slots based on the state | `export declare const useCopilotNavItemStyles_unstable: (state: CopilotNavItemState) => CopilotNavItemState;` |
| `useCopilotNavSubItem_unstable` | React hook | Create the state required to render CopilotNavSubItem. The returned state can be modified with hooks such as useCopilotNavSubItemStyles_unstable, before being passed to renderCopilotNavSubItem_unstable. | `export declare const useCopilotNavSubItem_unstable: (props: CopilotNavSubItemProps, ref: React_2.Ref<HTMLButtonElement \| HTMLAnchorElement>) => CopilotNavSubIt…` |
| `useCopilotNavSubItemGroup_unstable` | React hook | Create the state required to render CopilotNavSubItemGroup. The returned state can be modified with hooks such as useCopilotNavSubItemGroupStyles_unstable, before being passed to renderCopilotNavSubItemGroup_unstable. | `export declare const useCopilotNavSubItemGroup_unstable: (props: CopilotNavSubItemGroupProps, ref: React_2.Ref<HTMLDivElement>) => CopilotNavSubItemGroupState;` |
| `useCopilotNavSubItemGroupStyles_unstable` | React hook | Apply styling to the CopilotNavSubItemGroup slots based on the state | `export declare const useCopilotNavSubItemGroupStyles_unstable: (state: CopilotNavSubItemGroupState) => CopilotNavSubItemGroupState;` |
| `useCopilotNavSubItemStyles_unstable` | React hook | Apply styling to the CopilotNavSubItem slots based on the state | `export declare const useCopilotNavSubItemStyles_unstable: (state: CopilotNavSubItemState) => CopilotNavSubItemState;` |
| `useSplitCopilotNavCategoryItem_unstable` | React hook | Create the state required to render SplitCopilotNavCategoryItem. The returned state can be modified with hooks such as useSplitCopilotNavCategoryItemStyles_unstable, before being passed to renderSplitCopilotNavCategoryItem_unstable. | `export declare const useSplitCopilotNavCategoryItem_unstable: (props: SplitCopilotNavCategoryItemProps, ref: React_2.Ref<HTMLDivElement>) => SplitCopilotNavCat…` |
| `useSplitCopilotNavCategoryItemStyles_unstable` | React hook | Apply styling to the SplitCopilotNavCategoryItem slots based on the state | `export declare const useSplitCopilotNavCategoryItemStyles_unstable: (state: SplitCopilotNavCategoryItemState) => SplitCopilotNavCategoryItemState;` |
| `useSplitCopilotNavItem_unstable` | React hook | Create the state required to render SplitCopilotNavItem. The returned state can be modified with hooks such as useSplitCopilotNavItemStyles_unstable, before being passed to renderSplitCopilotNavItem_unstable. | `export declare const useSplitCopilotNavItem_unstable: (props: SplitCopilotNavItemProps, ref: React_2.Ref<HTMLDivElement>) => SplitCopilotNavItemState;` |
| `useSplitCopilotNavItemStyles_unstable` | React hook | Apply styling to the SplitCopilotNavItem slots based on the state | `export declare const useSplitCopilotNavItemStyles_unstable: (state: SplitCopilotNavItemState) => SplitCopilotNavItemState;` |

## Field details

#### `CopilotNavCategoryItemProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `level` | 1 \| 2 \| 3 | Yes | `2` | Level of the CopilotNavCategoryItem. Affects the indentation of the component. |

#### `CopilotNavDrawerProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `tabbable` | boolean | Yes | `false` | The component uses arrow navigation by default. Setting this to true enables tab AND arrow navigation. |

#### `CopilotNavItemProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `level` | 1 \| 2 \| 3 | Yes | `1` | Level of the CopilotNavItem. Affects the indentation of the component. |

#### `CopilotNavSubItemGroupSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `collapseMotion` | Slot<PresenceMotionSlotProps> | Yes |  |  |

#### `CopilotNavSubItemProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `appearance` | 'default' \| 'all' | Yes | `'default'` | Appearance variants of the CopilotNavSubItem. |
| `level` | 1 \| 2 \| 3 | Yes | `2` | Level of the CopilotNavSubItem. Affects the indentation of the component. |

#### `CopilotNavSubItemSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `icon` | Slot<'span'> | Yes |  | Icon that renders before the content. |

#### `SplitCopilotNavCategoryItemProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `level` | 1 \| 2 \| 3 | Yes | `2` | Level of the CopilotNavCategoryItem. Affects the indentation of the component. |
| `showExpandIconAtRest` | boolean | Yes | `false` | Show expand icon at rest. |
| `showActionButtonAtRest` | boolean | Yes | `false` | Show action button at rest. |
| `showSecondaryActionsAtRest` | boolean | Yes | `false` | Show secondary actions at rest. |
| `size` | 'small' \| 'medium' | Yes | `'medium'` | A SplitCopilotNavCategoryItem supports different sizes. |
| `expandIconTooltipContent` | string | Yes |  | Tooltip content for the expand icon. Note that this tooltip is keyboard and screen reader inaccessible, and should only contain text about the item and the expand action, such as "expand [category]". |
| `collapseIconTooltipContent` | string | Yes |  | Tooltip content for the collapse icon. Note that this tooltip is keyboard and screen reader inaccessible, and should only contain text about the item and the collapse action, such as "expand [category]". |

#### `SplitCopilotNavCategoryItemSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'div'> | No |  |  |
| `icon` | Slot<'span'> | Yes |  | Icon that renders before the content. Should be specific to each Category. |
| `navCategoryItem` | NonNullable<Slot<'button'>> | No |  | The NavCategoryItem Slot, a button that performs the primary open/close action. |
| `actionButton` | Slot<ButtonProps> | Yes |  | Basic button slot rendered after the content and before the expand icon. |
| `actionButtonTooltip` | Slot<typeof Tooltip> | Yes |  | Tooltip for the action button. |
| `secondaryActions` | Slot<'span'> | Yes |  | A slot for other actions as necessary. |
| `expandIcon` | NonNullable<Slot<'span'>> | No |  | Expand icon slot rendered after the content to indicate an open and closed state. |
| `expandIconTooltip` | Slot<typeof Tooltip> | Yes |  | Tooltip for the expand icon. Note that this tooltip is keyboard and screen reader inaccessible, and should only contain text about the item and the expand or collapse action. |

#### `SplitCopilotNavCategoryItemState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `selected` | boolean | No |  |  |

#### `SplitCopilotNavItemProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `showToggleButtonAtRest` | boolean | Yes | `false` | Show toggle button at rest. |
| `showMenuButtonAtRest` | boolean | Yes | `false` | Show menu button at rest. |
| `showActionButtonAtRest` | boolean | Yes | `false` | Show action button at rest. |
| `showSecondaryActionsAtRest` | boolean | Yes | `false` | Show secondary actions at rest. |
| `isMenuOpen` | boolean | Yes | `false` | Whether the app launcher context menu is open. |

#### `SplitCopilotNavItemSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `navItem` | NonNullable<Slot<CopilotNavItemProps & CopilotNavSubItemProps>> | Yes |  | The NavItem Slot. Will behave as a SubNavItem if it's in an a SubGroup. |
| `statusIcon` | Slot<'span'> | Yes |  | A slot for a presentational status icon. |
| `statusIconTooltip` | Slot<TooltipProps> | Yes |  | Tooltip for the status icon |
| `secondaryActions` | Slot<'span'> | Yes |  | A slot for other actions as necessary |

#### `SplitCopilotNavItemState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `selected` | boolean | No |  |  |
| `isMenuOpen` | boolean | No |  |  |
