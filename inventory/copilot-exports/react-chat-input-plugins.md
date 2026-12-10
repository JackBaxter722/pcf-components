# @fluentui-copilot/react-chat-input-plugins `v0.5.9`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-chat-input-plugins/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `$createChatInputEntityNode` | Function | Function utility exported by @fluentui-copilot/react-chat-input-plugins. | `export declare function $createChatInputEntityNode<T>(pluginId: string, text: string, data?: T, entityProps?: ChatInputEntityProps, key?: NodeKey): ChatInputEn…` |
| `$createChatInputTokenNode` | Design token / theme | Design token / theme value used by @fluentui-copilot/react-chat-input-plugins. | `export declare function $createChatInputTokenNode(text: string, componentProps?: ChatInputTokenProps, key?: NodeKey): ChatInputTokenNode;` |
| `$createGhostTextNode` | Function | Function utility exported by @fluentui-copilot/react-chat-input-plugins. | `export declare function $createGhostTextNode(id: string, content: string, exposeText?: boolean, componentProps?: GhostTextProps): GhostTextNode;` |
| `$isChatInputEntityNode` | Function | Function utility exported by @fluentui-copilot/react-chat-input-plugins. | `export declare function $isChatInputEntityNode<T>(node: LexicalNode \| null \| undefined): node is ChatInputEntityNode<T>;` |
| `$isChatInputTokenNode` | Design token / theme | Design token / theme value used by @fluentui-copilot/react-chat-input-plugins. | `export declare function $isChatInputTokenNode(node: LexicalNode \| null \| undefined): node is ChatInputTokenNode;` |
| `$isGhostTextNode` | Function | Function utility exported by @fluentui-copilot/react-chat-input-plugins. | `export declare function $isGhostTextNode(node: LexicalNode \| null \| undefined): node is GhostTextNode;` |
| `BasicFunctionalityPlugin` | Plugin | Plugin for composing with @fluentui-copilot/react-chat-input-plugins inputs/editors. | `export declare const BasicFunctionalityPlugin: React_2.ForwardRefExoticComponent<BasicFunctionalityPluginProps & React_2.RefAttributes<BasicFunctionalityPlugin…` |
| `BasicFunctionalityPluginProps` | Plugin | Plugin for composing with @fluentui-copilot/react-chat-input-plugins inputs/editors. | `export declare type BasicFunctionalityPluginProps = { … }` |
| `BasicFunctionalityPluginRef` | Plugin | Plugin for composing with @fluentui-copilot/react-chat-input-plugins inputs/editors. | `export declare type BasicFunctionalityPluginRef = { … }` |
| `ChatInputEntity` | React component | React component exported by @fluentui-copilot/react-chat-input-plugins. | `export declare const ChatInputEntity: ForwardRefComponent<ChatInputEntityProps>;` |
| `chatInputEntityClassNames` | Style / class names | Style / class names for `chatInputEntity`. | `export declare const chatInputEntityClassNames: SlotClassNames<ChatInputEntitySlots>;` |
| `ChatInputEntityNode` | Class | Class exported by @fluentui-copilot/react-chat-input-plugins. | `export declare class ChatInputEntityNode<T> extends DecoratorNode<JSXElement \| null> { … }` |
| `ChatInputEntityPlugin` | Plugin | Plugin for composing with @fluentui-copilot/react-chat-input-plugins inputs/editors. | `export declare const ChatInputEntityPlugin: <ExtraDataType>(props: ChatInputEntityPluginProps<ExtraDataType, ChatInputEntityProps> & { … }` |
| `ChatInputEntityPluginRef` | Plugin | Plugin for composing with @fluentui-copilot/react-chat-input-plugins inputs/editors. | `export declare type ChatInputEntityPluginRef<ExtraDataType = undefined> = { … }` |
| `ChatInputEntityProps` | Props type | ChatInputEntity Props | `export declare type ChatInputEntityProps = ComponentProps<Partial<ChatInputEntitySlots>, 'text'> & {};` |
| `ChatInputEntitySlots` | Slots type | Slots type describing the slots of `ChatInputEntity`. | `export declare type ChatInputEntitySlots = { … }` |
| `ChatInputEntityState` | State type | State used in rendering ChatInputEntity | `export declare type ChatInputEntityState = ComponentState<ChatInputEntitySlots>;` |
| `ChatInputToken` | Design token / theme | Design token / theme value used by @fluentui-copilot/react-chat-input-plugins. | `export declare const ChatInputToken: ForwardRefComponent<ChatInputTokenProps>;` |
| `chatInputTokenClassNames` | Design token / theme | Design token / theme value used by @fluentui-copilot/react-chat-input-plugins. | `export declare const chatInputTokenClassNames: SlotClassNames<ChatInputTokenSlots>;` |
| `ChatInputTokenNode` | Design token / theme | Design token / theme value used by @fluentui-copilot/react-chat-input-plugins. | `export declare class ChatInputTokenNode extends DecoratorNode<JSXElement \| null> { … }` |
| `ChatInputTokenProps` | Design token / theme | ChatInputToken Props | `export declare type ChatInputTokenProps = ComponentProps<ChatInputTokenSlots> & {};` |
| `ChatInputTokenSlots` | Design token / theme | Design token / theme value used by @fluentui-copilot/react-chat-input-plugins. | `export declare type ChatInputTokenSlots = { … }` |
| `ChatInputTokenState` | Design token / theme | State used in rendering ChatInputToken | `export declare type ChatInputTokenState = ComponentState<ChatInputTokenSlots>;` |
| `GhostText` | React component | React component exported by @fluentui-copilot/react-chat-input-plugins. | `export declare const GhostText: ForwardRefComponent<GhostTextProps>;` |
| `ghostTextClassNames` | Style / class names | Style / class names for `ghostText`. | `export declare const ghostTextClassNames: SlotClassNames<GhostTextSlots>;` |
| `GhostTextNode` | Class | Class exported by @fluentui-copilot/react-chat-input-plugins. | `export declare class GhostTextNode extends DecoratorNode<JSXElement \| null> { … }` |
| `GhostTextPlugin` | Plugin | Plugin for composing with @fluentui-copilot/react-chat-input-plugins inputs/editors. | `export declare function GhostTextPlugin(props: GhostTextPluginProps): JSXElement \| null;` |
| `GhostTextPluginProps` | Plugin | Plugin for composing with @fluentui-copilot/react-chat-input-plugins inputs/editors. | `export declare type GhostTextPluginProps = { … }` |
| `GhostTextProps` | Props type | GhostText Props | `export declare type GhostTextProps = ComponentProps<GhostTextSlots> & { … }` |
| `GhostTextSlots` | Slots type | Slots type describing the slots of `GhostText`. | `export declare type GhostTextSlots = { … }` |
| `GhostTextState` | State type | State used in rendering GhostText | `export declare type GhostTextState = ComponentState<GhostTextSlots>;` |
| `ImperativeControlPlugin` | Plugin | Plugin for composing with @fluentui-copilot/react-chat-input-plugins inputs/editors. | `export declare const ImperativeControlPlugin: React_2.ForwardRefExoticComponent<React_2.RefAttributes<IImperativeControlBase>>;` |
| `ImperativeControlPluginProps` | Plugin | Plugin for composing with @fluentui-copilot/react-chat-input-plugins inputs/editors. | `export declare type ImperativeControlPluginProps = {};` |
| `ImperativeControlPluginRef` | Plugin | Plugin for composing with @fluentui-copilot/react-chat-input-plugins inputs/editors. | `export declare type ImperativeControlPluginRef = IImperativeControlBase;` |
| `ManualGhostTextPlugin` | Plugin | Plugin for composing with @fluentui-copilot/react-chat-input-plugins inputs/editors. | `export declare const ManualGhostTextPlugin: React_2.ForwardRefExoticComponent<ManualGhostTextProps & React_2.RefAttributes<ManualGhostTextRef>>;` |
| `ManualGhostTextProps` | Props type | Props type for the `ManualGhostText` component. | `export declare type ManualGhostTextProps = { … }` |
| `ManualGhostTextRef` | Type | Type from @fluentui-copilot/react-chat-input-plugins. | `export declare type ManualGhostTextRef = IManualGhostTextBase<GhostTextProps>;` |
| `PasteUnfurlingPlugin` | Plugin | Plugin for composing with @fluentui-copilot/react-chat-input-plugins inputs/editors. | `export declare const PasteUnfurlingPlugin: <ExtraDataType>(props: PasteUnfurlingPluginProps<ExtraDataType>) => null;` |
| `PasteUnfurlingPluginProps` | Plugin | Plugin for composing with @fluentui-copilot/react-chat-input-plugins inputs/editors. | `export declare type PasteUnfurlingPluginProps<ExtraDataType> = Omit<PasteUnfurlingPluginBaseProps<ExtraDataType, ChatInputEntityProps>, '$createEntityNode'> & …` |
| `renderChatInputEntity_unstable` | Export | Render the final JSX of ChatInputEntity | `export declare const renderChatInputEntity_unstable: (state: ChatInputEntityState) => JSXElement;` |
| `renderChatInputToken_unstable` | Design token / theme | Render the final JSX of ChatInputToken | `export declare const renderChatInputToken_unstable: (state: ChatInputTokenState) => JSXElement;` |
| `renderGhostText_unstable` | Export | Render the final JSX of GhostText | `export declare const renderGhostText_unstable: (state: GhostTextState) => JSXElement;` |
| `SerializedChatInputEntityNode` | Type | Type from @fluentui-copilot/react-chat-input-plugins. | `export declare type SerializedChatInputEntityNode<T> = Spread< { … }` |
| `SerializedChatInputTokenNode` | Design token / theme | Design token / theme value used by @fluentui-copilot/react-chat-input-plugins. | `export declare type SerializedChatInputTokenNode = Spread< { … }` |
| `SerializedGhostTextNode` | Type | Type from @fluentui-copilot/react-chat-input-plugins. | `export declare type SerializedGhostTextNode = Spread< { … }` |
| `useChatInputEntity_unstable` | React hook | Create the state required to render ChatInputEntity. The returned state can be modified with hooks such as useChatInputEntityStyles_unstable, before being passed to renderChatInputEntity_unstable. | `export declare const useChatInputEntity_unstable: (props: ChatInputEntityProps, ref: React_2.Ref<HTMLSpanElement \| HTMLAnchorElement>) => ChatInputEntityState;` |
| `useChatInputEntityStyles_unstable` | React hook | Apply styling to the ChatInputEntity slots based on the state | `export declare const useChatInputEntityStyles_unstable: (state: ChatInputEntityState) => ChatInputEntityState;` |
| `useChatInputToken_unstable` | Design token / theme | Create the state required to render ChatInputToken. The returned state can be modified with hooks such as useChatInputTokenStyles_unstable, before being passed to renderChatInputToken_unstable. | `export declare const useChatInputToken_unstable: (props: ChatInputTokenProps, ref: React_2.Ref<HTMLElement>) => ChatInputTokenState;` |
| `useChatInputTokenStyles_unstable` | Design token / theme | Apply styling to the ChatInputToken slots based on the state | `export declare const useChatInputTokenStyles_unstable: (state: ChatInputTokenState) => ChatInputTokenState;` |
| `useGhostText_unstable` | React hook | Create the state required to render GhostText. The returned state can be modified with hooks such as useGhostTextStyles_unstable, before being passed to renderGhostText_unstable. | `export declare const useGhostText_unstable: (props: GhostTextProps, ref: React_2.Ref<HTMLSpanElement>) => GhostTextState;` |
| `useGhostTextStyles_unstable` | React hook | Apply styling to the GhostText slots based on the state | `export declare const useGhostTextStyles_unstable: (state: GhostTextState) => GhostTextState;` |

## Field details

#### `BasicFunctionalityPluginProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `trimWhitespace` | boolean | Yes |  |  |
| `onCountChanged` | (count: number) => void | Yes |  |  |
| `onContentChange` | (value: string) => void | Yes |  |  |
| `onPaste` | (event: ClipboardEvent) => void | Yes |  |  |
| `isSentinelNodeEnabled` | boolean | Yes |  |  |

#### `BasicFunctionalityPluginRef` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `setIsDisabled` | (isDisabled: boolean) => void | No |  |  |

#### `ChatInputEntityNode` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `__pluginId` | string | No |  |  |
| `__text` | string | No |  |  |
| `__entityProps` | ChatInputEntityProps | Yes |  |  |
| `__data` | T | Yes |  |  |

#### `ChatInputEntityPlugin` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `controlRef` | React_2.Ref<ChatInputEntityPluginRef<ExtraDataType>> | No |  |  |

#### `ChatInputEntityPluginRef` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `insertChatInputEntity` | (props: ChatInputEntityData<ExtraDataType, ChatInputEntityProps>) => string \| undefined | No |  |  |
| `removeChatInputEntity` | (keyOrPredicate: string \| ((entity: ChatInputEntityData<ExtraDataType, ChatInputEntityProps>, i: number) => boolean)) => void | No |  |  |
| `updateChatInputEntityProps` | (keyOrPredicate: string \| ((entity: ChatInputEntityData<ExtraDataType, ChatInputEntityProps>, i: number) => boolean), props: ChatInputEntityData<ExtraDataType, ChatInputEntityProps> \| ((oldProps: ChatInputEntityData<ExtraDataType, ChatInputEntityProps>) => ChatInputEntityData<ExtraDataType, ChatInputEntityProps>)) => void | No |  |  |
| `getActiveEntities` | () => ChatInputEntityData<ExtraDataType, ChatInputEntityProps>[] | No |  |  |

#### `ChatInputEntitySlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'span'>> | No |  |  |
| `text` | Slot<'span', 'a'> | No |  |  |
| `sensitivity` | Slot<'span'> | Yes |  |  |

#### `ChatInputTokenNode` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `__text` | string | No |  |  |
| `__componentProps` | ChatInputTokenProps | Yes |  |  |

#### `ChatInputTokenSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'span'> | No |  |  |

#### `GhostTextNode` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `__content` | string | No |  |  |
| `__id` | string | No |  |  |
| `__allowCommitting` | boolean | Yes |  |  |
| `__componentProps` | GhostTextProps | Yes |  |  |
| `__exposeText` | boolean | Yes |  |  |

#### `GhostTextPluginProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `id` | string | No |  |  |
| `$getGhostText` | (editor: LexicalEditor, editorState: EditorState, prevEditorState: EditorState) => Promise<string \| undefined> | No |  |  |
| `ghostTextProps` | GhostTextProps | Yes |  |  |
| `exposeText` | boolean | Yes |  |  |
| `allowCompletion` | boolean | Yes |  |  |

#### `GhostTextProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `nodeKey` | string | Yes |  |  |

#### `GhostTextSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'span'> | No |  |  |
| `indicator` | Slot<'span'> | Yes |  |  |

#### `ManualGhostTextProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `id` | string | No |  |  |

#### `SerializedChatInputEntityNode` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `pluginId` | string | No |  |  |
| `text` | string | No |  |  |
| `data` | T | Yes |  |  |
| `entityProps` | ChatInputEntityProps | Yes |  |  |

#### `SerializedChatInputTokenNode` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | string | No |  |  |
| `componentProps` | ChatInputTokenProps | Yes |  |  |

#### `SerializedGhostTextNode` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `content` | string | No |  |  |
| `id` | string | No |  |  |
| `componentProps` | GhostTextProps | Yes |  |  |
| `exposeText` | boolean | Yes |  |  |
