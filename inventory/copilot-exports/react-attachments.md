# @fluentui-copilot/react-attachments `v0.13.8`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-attachments/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `AgentTag` | React component | React component exported by @fluentui-copilot/react-attachments. | `export declare const AgentTag: ForwardRefComponent<AgentTagProps>;` |
| `agentTagClassNames` | Style / class names | Style / class names for `agentTag`. | `export declare const agentTagClassNames: SlotClassNames<AgentTagSlots>;` |
| `AgentTagProps` | Props type | AgentTag Props | `export declare type AgentTagProps = ComponentProps<Partial<Omit<AgentTagSlots, 'primaryAction' \| 'progress'>>> & Omit<AttachmentProps, keyof AttachmentSlots \| …` |
| `AgentTagSlots` | Slots type | Slots type describing the slots of `AgentTag`. | `export declare type AgentTagSlots = AttachmentSlots;` |
| `AgentTagState` | State type | State used in rendering AgentTag | `export declare type AgentTagState = ComponentState<AgentTagSlots> & Omit<AttachmentState, keyof AttachmentSlots>;` |
| `Attachment` | React component | React component exported by @fluentui-copilot/react-attachments. | `export declare const Attachment: ForwardRefComponent<AttachmentProps>;` |
| `attachmentClassNames` | Style / class names | Style / class names for `attachment`. | `export declare const attachmentClassNames: SlotClassNames<AttachmentSlots>;` |
| `AttachmentDismissedData` | Type | Type from @fluentui-copilot/react-attachments. | `export declare type AttachmentDismissedData = { … }` |
| `AttachmentList` | React component | React component exported by @fluentui-copilot/react-attachments. | `export declare const AttachmentList: ForwardRefComponent<AttachmentListProps>;` |
| `attachmentListClassNames` | Style / class names | Style / class names for `attachmentList`. | `export declare const attachmentListClassNames: SlotClassNames<AttachmentListSlots>;` |
| `AttachmentListContext` | Export | Export from @fluentui-copilot/react-attachments. | `export declare const AttachmentListContext: Context<AttachmentListContextValue>;` |
| `AttachmentListContextValue` | Type | Context shared between AttachmentList and its children components | `export declare type AttachmentListContextValue = Pick<AttachmentListState, 'onAttachmentDismiss' \| 'shouldUseOverflow' \| 'numberOfAttachments'>;` |
| `AttachmentListProps` | Props type | AttachmentList Props | `export declare type AttachmentListProps = ComponentProps<Partial<AttachmentListSlots>> & DesignVersion & { … }` |
| `AttachmentListProvider` | Export | Export from @fluentui-copilot/react-attachments. | `export declare const AttachmentListProvider: Provider<AttachmentListContextValue> & FC<ProviderProps<AttachmentListContextValue>>;` |
| `AttachmentListSlots` | Slots type | Slots type describing the slots of `AttachmentList`. | `export declare type AttachmentListSlots = { … }` |
| `AttachmentListState` | State type | State used in rendering AttachmentList | `export declare type AttachmentListState = ComponentState<AttachmentListSlots> & Pick<AttachmentListProps, 'onAttachmentDismiss' \| 'overflowMenuProps' \| 'design…` |
| `AttachmentOverflowMenu` | Export | Export from @fluentui-copilot/react-attachments. | `export declare const AttachmentOverflowMenu: React_2.FC<AttachmentOverflowMenuProps>;` |
| `AttachmentOverflowMenuButton` | React component | React component exported by @fluentui-copilot/react-attachments. | `export declare const AttachmentOverflowMenuButton: ForwardRefComponent<AttachmentOverflowMenuButtonProps>;` |
| `attachmentOverflowMenuButtonClassNames` | Style / class names | Style / class names for `attachmentOverflowMenuButton`. | `export declare const attachmentOverflowMenuButtonClassNames: SlotClassNames<AttachmentOverflowMenuButtonSlots>;` |
| `AttachmentOverflowMenuButtonProps` | Props type | AttachmentOverflowMenuButton Props | `export declare type AttachmentOverflowMenuButtonProps = ComponentProps<Partial<AttachmentOverflowMenuButtonSlots>> & CopilotMode & DesignVersion & { … }` |
| `AttachmentOverflowMenuButtonSlots` | Slots type | Slots type describing the slots of `AttachmentOverflowMenuButton`. | `export declare type AttachmentOverflowMenuButtonSlots = { … }` |
| `AttachmentOverflowMenuButtonState` | State type | State used in rendering AttachmentOverflowMenuButton | `export declare type AttachmentOverflowMenuButtonState = ComponentState<AttachmentOverflowMenuButtonSlots> & Pick<AttachmentOverflowMenuState, 'isOverflowing' \|…` |
| `AttachmentOverflowMenuContext` | Export | Export from @fluentui-copilot/react-attachments. | `export declare const AttachmentOverflowMenuContext: Context<AttachmentOverflowMenuContextValue>;` |
| `AttachmentOverflowMenuContextValue` | Type | Context shared between AttachmentOverflowMenu and its children components | `export declare type AttachmentOverflowMenuContextValue = Pick<AttachmentOverflowMenuState, 'isOverflowing' \| 'overflowButtonRef' \| 'overflowCount'>;` |
| `AttachmentOverflowMenuItem` | React component | React component exported by @fluentui-copilot/react-attachments. | `export declare const AttachmentOverflowMenuItem: ForwardRefComponent<AttachmentOverflowMenuItemProps>;` |
| `attachmentOverflowMenuItemClassNames` | Style / class names | Style / class names for `attachmentOverflowMenuItem`. | `export declare const attachmentOverflowMenuItemClassNames: SlotClassNames<AttachmentOverflowMenuItemSlots>;` |
| `AttachmentOverflowMenuItemProps` | Props type | AttachmentOverflowMenuItem Props | `export declare type AttachmentOverflowMenuItemProps = ComponentProps<Partial<AttachmentOverflowMenuItemSlots>> & DesignVersion & Pick<AttachmentProps, 'id' \| '…` |
| `AttachmentOverflowMenuItemSlots` | Slots type | Slots type describing the slots of `AttachmentOverflowMenuItem`. | `export declare type AttachmentOverflowMenuItemSlots = { … }` |
| `AttachmentOverflowMenuItemState` | State type | State used in rendering AttachmentOverflowMenuItem | `export declare type AttachmentOverflowMenuItemState = ComponentState<AttachmentOverflowMenuItemSlots> & Pick<AttachmentOverflowMenuItemProps, 'imageOnly' \| 'de…` |
| `AttachmentOverflowMenuProps` | Props type | AttachmentOverflowMenu Props | `export declare type AttachmentOverflowMenuProps = MenuProps;` |
| `AttachmentOverflowMenuProvider` | Export | Export from @fluentui-copilot/react-attachments. | `export declare const AttachmentOverflowMenuProvider: Provider<AttachmentOverflowMenuContextValue> & FC<ProviderProps<AttachmentOverflowMenuContextValue>>;` |
| `AttachmentOverflowMenuSlots` | Slots type | Slots type describing the slots of `AttachmentOverflowMenu`. | `export declare type AttachmentOverflowMenuSlots = MenuSlots;` |
| `AttachmentOverflowMenuState` | State type | State used in rendering AttachmentOverflowMenu | `export declare type AttachmentOverflowMenuState = MenuState & { … }` |
| `AttachmentProps` | Props type | Attachment Props | `export declare type AttachmentProps = Omit<ComponentProps<Partial<AttachmentSlots>>, 'content'> & Pick<Partial<AttachmentSlots>, 'content'> & CopilotMode & Des…` |
| `AttachmentSlots` | Slots type | Slots type describing the slots of `Attachment`. | `export declare type AttachmentSlots = { … }` |
| `AttachmentState` | State type | State used in rendering Attachment | `export declare type AttachmentState = ComponentState<AttachmentSlots> & Required<Pick<AttachmentProps, 'id' \| 'size' \| 'designVersion' \| 'mode' \| 'dismissOnly'…` |
| `renderAgentTag_unstable` | Export | Render the final JSX of AgentTag | `export declare const renderAgentTag_unstable: (state: AgentTagState) => JSXElement;` |
| `renderAttachment_unstable` | Export | Render the final JSX of Attachment | `export declare const renderAttachment_unstable: (state: AttachmentState) => JSXElement;` |
| `renderAttachmentList_unstable` | Export | Render the final JSX of AttachmentList | `export declare const renderAttachmentList_unstable: (state: AttachmentListState, contextValues: AttachmentListContextValues) => JSXElement;` |
| `renderAttachmentOverflowMenu_unstable` | Export | Render the final JSX of AttachmentOverflowMenu | `export declare const renderAttachmentOverflowMenu_unstable: (state: AttachmentOverflowMenuState, contextValues: { … }` |
| `renderAttachmentOverflowMenuButton_unstable` | Export | Render the final JSX of AttachmentOverflowMenuButton | `export declare const renderAttachmentOverflowMenuButton_unstable: (state: AttachmentOverflowMenuButtonState) => JSXElement \| null;` |
| `renderAttachmentOverflowMenuItem_unstable` | Export | Render the final JSX of AttachmentOverflowMenuItem | `export declare const renderAttachmentOverflowMenuItem_unstable: (state: AttachmentOverflowMenuItemState) => JSXElement \| null;` |
| `useAgentTag_unstable` | React hook | Create the state required to render AgentTag. The returned state can be modified with hooks such as useAgentTagStyles_unstable, before being passed to renderAgentTag_unstable. | `export declare const useAgentTag_unstable: (props: AgentTagProps, ref: React_2.Ref<HTMLDivElement>) => AgentTagState;` |
| `useAgentTagStyles_unstable` | React hook | Apply styling to the AgentTag slots based on the state | `export declare const useAgentTagStyles_unstable: (state: AgentTagState) => AgentTagState;` |
| `useAttachment_unstable` | React hook | Create the state required to render Attachment. The returned state can be modified with hooks such as useAttachmentStyles_unstable, before being passed to renderAttachment_unstable. | `export declare const useAttachment_unstable: (props: AttachmentProps, ref: React_2.Ref<HTMLDivElement>) => AttachmentState;` |
| `useAttachmentList_unstable` | React hook | Create the state required to render AttachmentList. The returned state can be modified with hooks such as useAttachmentListStyles_unstable, before being passed to renderAttachmentList_unstable. | `export declare const useAttachmentList_unstable: (props: AttachmentListProps, ref: React_2.Ref<HTMLDivElement>) => AttachmentListState;` |
| `useAttachmentListContext_unstable` | React hook | React hook exported by @fluentui-copilot/react-attachments. | `export declare const useAttachmentListContext_unstable: <T>(selector: ContextSelector<AttachmentListContextValue, T>) => T;` |
| `useAttachmentListStyles_unstable` | React hook | Apply styling to the AttachmentList slots based on the state | `export declare const useAttachmentListStyles_unstable: (state: AttachmentListState) => AttachmentListState;` |
| `useAttachmentOverflowMenu_unstable` | React hook | Create the state required to render AttachmentOverflowMenu. The returned state can be modified with hooks such as useAttachmentOverflowMenuStyles_unstable, before being passed to renderAttachmentOverflowMenu_unstable. | `export declare const useAttachmentOverflowMenu_unstable: (props: AttachmentOverflowMenuProps) => AttachmentOverflowMenuState;` |
| `useAttachmentOverflowMenuButton_unstable` | React hook | Create the state required to render AttachmentOverflowMenuButton. The returned state can be modified with hooks such as useAttachmentOverflowMenuButtonStyles_unstable, before being passed to renderAttachmentOverflowMenuButton_unstable. | `export declare const useAttachmentOverflowMenuButton_unstable: (props: AttachmentOverflowMenuButtonProps, ref: React_2.Ref<HTMLButtonElement>) => AttachmentOve…` |
| `useAttachmentOverflowMenuButtonStyles_unstable` | React hook | Apply styling to the AttachmentOverflowMenuButton slots based on the state | `export declare const useAttachmentOverflowMenuButtonStyles_unstable: (state: AttachmentOverflowMenuButtonState) => AttachmentOverflowMenuButtonState;` |
| `useAttachmentOverflowMenuContext_unstable` | React hook | React hook exported by @fluentui-copilot/react-attachments. | `export declare const useAttachmentOverflowMenuContext_unstable: <T>(selector: ContextSelector<AttachmentOverflowMenuContextValue, T>) => T;` |
| `useAttachmentOverflowMenuItem_unstable` | React hook | Create the state required to render AttachmentOverflowMenuItem. The returned state can be modified with hooks such as useAttachmentOverflowMenuItemStyles_unstable, before being passed to renderAttachmentOverflowMenuItem_unstable. | `export declare const useAttachmentOverflowMenuItem_unstable: (props: AttachmentOverflowMenuItemProps, ref: React_2.Ref<HTMLDivElement>) => AttachmentOverflowMe…` |
| `useAttachmentOverflowMenuItemStyles_unstable` | React hook | Apply styling to the AttachmentList slots based on the state | `export declare const useAttachmentOverflowMenuItemStyles_unstable: (state: AttachmentOverflowMenuItemState) => AttachmentOverflowMenuItemState;` |
| `useAttachmentStyles_unstable` | React hook | Apply styling to the Attachment slots based on the state | `export declare const useAttachmentStyles_unstable: (state: AttachmentState) => AttachmentState;` |

## Field details

#### `AttachmentDismissedData` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `content` | AttachmentProps['children'] | Yes |  |  |
| `media` | AttachmentProps['media'] | Yes |  |  |
| `id` | string | Yes |  |  |

#### `AttachmentListProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `onAttachmentDismiss` | (e: React.MouseEvent<HTMLAnchorElement \| HTMLButtonElement \| HTMLDivElement>, data: AttachmentDismissedData) => void | Yes |  | Callback fired when an attachment is dismissed. |
| `overflowMenuProps` | Omit<AttachmentOverflowMenuProps, 'children'> | Yes |  | Props that will be passed to the overflow menu. |
| `maxVisibleAttachments` | number | Yes | `undefined` | The maximum number of attachments to display before the overflow button is shown even if there is enough space available to show more. If not set, the overflow functionality will be disabled. |

#### `AttachmentListSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'div'> | No |  |  |
| `menuList` | Slot<typeof MenuList> | Yes |  |  |
| `menuPopover` | Slot<typeof MenuPopover> | Yes |  |  |
| `overflowMenuButton` | Slot<'span'> | No |  | An AttachmentList has an overflow menu when `maxVisibleAttachments` is exceeded. Adding a custom button for the overflow menu is supported. |

#### `AttachmentListState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `shouldUseOverflow` | boolean | No |  |  |
| `numberOfAttachments` | number | No |  |  |

#### `AttachmentOverflowMenuButtonProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isLoading` | boolean | Yes | `false` | Toggle prop to indicate that there are Attachments in the overflow menu that's currently loading. Setting this to true will show an indeterminate progress bar on the button. |
| `text` | string \| ((overflowCount: number) => React.ReactNode) | Yes |  |  |

#### `AttachmentOverflowMenuButtonSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'button'>> | No |  |  |
| `progress` | NonNullable<Slot<typeof ProgressBar>> | No |  |  |

#### `AttachmentOverflowMenuButtonState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `fullyOverflowed` | boolean | No |  | True when all attachments are overflowed into the overflow menu. |

#### `AttachmentOverflowMenuItemSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<typeof MenuItem>> | No |  |  |
| `progress` | Slot<typeof ProgressBar> | Yes |  |  |

#### `AttachmentOverflowMenuItemState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isVisible` | boolean | No |  |  |

#### `AttachmentOverflowMenuState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isOverflowing` | boolean | No |  |  |
| `overflowButtonRef` | React.MutableRefObject<HTMLButtonElement \| null> | Yes |  |  |
| `overflowCount` | number | No |  |  |

#### `AttachmentProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `imageOnly` | boolean | Yes | `false` | Use this prop if an attachment has no text content. |
| `size` | 'small' \| 'medium' | Yes | `'medium'` | An attachment supports different sizes. |
| `dismissOnly` | boolean | Yes |  | Use this prop if the attachment has no primary action and should be rendered as a single button |

#### `AttachmentSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `primaryAction` | NonNullable<Slot<'button', 'span'>> | No |  | Attachments support a primary action. |
| `dismissButton` | NonNullable<Slot<'button'>> | No |  | Attachments have a dismiss button. |
| `media` | Slot<'span'> | Yes |  | Attachments can include an image or other media. |
| `content` | NonNullable<Slot<'span'>> | No |  | The content of the attachment. |
| `dismissIcon` | NonNullable<Slot<'span'>> | No |  | The icon that renders for the `dismissButton`. |
| `progress` | Slot<typeof ProgressBar> | Yes |  | An attachment supports a progress bar, which can display the attachment's upload progress. |

#### `AttachmentState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isLoading` | boolean | No |  |  |
| `shouldUseOverflow` | boolean | No |  |  |

#### `renderAttachmentOverflowMenu_unstable` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `menuContextValues` | MenuContextValues | No |  |  |
| `attachmentOverflowMenuContextValues` | AttachmentOverflowMenuContextValues | No |  |  |
