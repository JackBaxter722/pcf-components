# @fluentui-copilot/chat-input-plugins `v0.5.4`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/chat-input-plugins/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `$createSentinelNode` | Function | Function utility exported by @fluentui-copilot/chat-input-plugins. | `export declare function $createSentinelNode(key?: NodeKey): SentinelNode;` |
| `$isSentinelNode` | Function | Function utility exported by @fluentui-copilot/chat-input-plugins. | `export declare function $isSentinelNode(node: LexicalNode \| null): node is SentinelNode;` |
| `BasicFunctionalityBase` | Class | Class exported by @fluentui-copilot/chat-input-plugins. | `export declare class BasicFunctionalityBase implements IBasicFunctionalityBase { private __editor; private __contentChangeCleanup?; private __trimWhitespaceCle…` |
| `ChatInputEntityData` | Type | Type from @fluentui-copilot/chat-input-plugins. | `export declare type ChatInputEntityData<ExtraDataType, NodePropsType> = { … }` |
| `ChatInputEntityPluginBase` | Plugin | Plugin for composing with @fluentui-copilot/chat-input-plugins inputs/editors. | `export declare class ChatInputEntityPluginBase<ExtraDataType, NodePropsType, NodeType extends IEntityNode<ExtraDataType, NodePropsType>> implements IChatInputE…` |
| `ChatInputEntityPluginProps` | Plugin | Plugin for composing with @fluentui-copilot/chat-input-plugins inputs/editors. | `export declare type ChatInputEntityPluginProps<ExtraDataType, NodePropsType> = { … }` |
| `GetGhostTextFunction` | Type | Type from @fluentui-copilot/chat-input-plugins. | `export declare type GetGhostTextFunction = (editor: LexicalEditor, editorState: EditorState, prevEditorState: EditorState) => Promise<string \| undefined>;` |
| `GhostTextPluginBase` | Plugin | Plugin for composing with @fluentui-copilot/chat-input-plugins inputs/editors. | `export declare class GhostTextPluginBase<ComponentPropsType> { private __id; private __$getGhostText; private __componentProps?; private __exposeText?; private…` |
| `IBasicFunctionalityBase` | Type | Type from @fluentui-copilot/chat-input-plugins. | `export declare interface IBasicFunctionalityBase { … }` |
| `IChatInputEntityPluginBase` | Plugin | Plugin for composing with @fluentui-copilot/chat-input-plugins inputs/editors. | `export declare interface IChatInputEntityPluginBase<ExtraDataType, NodePropsType> { … }` |
| `IEntityNode` | Type | A lexical node representing an entity should conform to this interface | `export declare interface IEntityNode<ExtraDataType, NodePropsType> extends LexicalNode { … }` |
| `IGhostTextNode` | Type | Type from @fluentui-copilot/chat-input-plugins. | `export declare interface IGhostTextNode<ComponentPropsType> extends LexicalNode { … }` |
| `IImperativeControlBase` | Type | Type from @fluentui-copilot/chat-input-plugins. | `export declare interface IImperativeControlBase { … }` |
| `IManualGhostTextBase` | Type | Type from @fluentui-copilot/chat-input-plugins. | `export declare interface IManualGhostTextBase<ComponentPropsType> { … }` |
| `ImperativeControlBase` | Class | Class exported by @fluentui-copilot/chat-input-plugins. | `export declare class ImperativeControlBase implements IImperativeControlBase { private __editor; constructor(editor: LexicalEditor); moveCursor(location: numbe…` |
| `ManualGhostTextBase` | Class | Class exported by @fluentui-copilot/chat-input-plugins. | `export declare class ManualGhostTextBase<ComponentPropsType> implements IManualGhostTextBase<ComponentPropsType> { private __editor; private __nodeKey?; privat…` |
| `PasteUnfurlingPluginBaseProps` | Plugin | Plugin for composing with @fluentui-copilot/chat-input-plugins inputs/editors. | `export declare type PasteUnfurlingPluginBaseProps<ExtraDataType, NodePropsType> = { … }` |
| `PasteUnfurlingTransformedPart` | Type | Type from @fluentui-copilot/chat-input-plugins. | `export declare type PasteUnfurlingTransformedPart<ExtraDataType, NodePropsType> = { … }` |
| `PasteUnfurlingTransformFunction` | Type | Type from @fluentui-copilot/chat-input-plugins. | `export declare type PasteUnfurlingTransformFunction<ExtraDataType, NodePropsType> = (event: ClipboardEvent, editor: LexicalEditor) => PasteUnfurlingTransformRe…` |
| `PasteUnfurlingTransformResult` | Type | Type from @fluentui-copilot/chat-input-plugins. | `export declare type PasteUnfurlingTransformResult<ExtraDataType, NodePropsType> = { … }` |
| `registerPasteUnfurlingPlugin` | Plugin | Plugin for composing with @fluentui-copilot/chat-input-plugins inputs/editors. | `export declare function registerPasteUnfurlingPlugin<ExtraDataType, NodePropsType>(editor: LexicalEditor, props: PasteUnfurlingPluginBaseProps<ExtraDataType, N…` |
| `SENTINEL_VALUE` | Export | Export from @fluentui-copilot/chat-input-plugins. | `export declare const SENTINEL_VALUE = "\u200B\u200C";` |
| `SentinelNode` | Class | Class exported by @fluentui-copilot/chat-input-plugins. | `export declare class SentinelNode extends TextNode { constructor(key?: NodeKey); static getType(): string; static clone(node: SentinelNode): SentinelNode; crea…` |

## Field details

#### `ChatInputEntityData` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `text` | string | No |  |  |
| `entityProps` | NodePropsType | Yes |  |  |
| `data` | ExtraDataType | Yes |  |  |

#### `ChatInputEntityPluginProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `id` | string | No |  |  |
| `onChatInputEntityAdded` | (entity: ChatInputEntityData<ExtraDataType, NodePropsType>, nodeKey: NodeKey) => void | Yes |  |  |
| `onChatInputEntityDeleted` | (entity: ChatInputEntityData<ExtraDataType, NodePropsType>, nodeKey: NodeKey) => void | Yes |  |  |
| `skipInitialization` | boolean | Yes |  |  |

#### `IBasicFunctionalityBase` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `setIsDisabled` | (isDisabled: boolean) => void | No |  |  |

#### `IChatInputEntityPluginBase` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `insertChatInputEntity` | (props: ChatInputEntityData<ExtraDataType, NodePropsType>) => string \| undefined | No |  |  |
| `removeChatInputEntity` | (keyOrPredicate: string \| ((entity: ChatInputEntityData<ExtraDataType, NodePropsType>, i: number) => boolean)) => void | No |  |  |
| `updateChatInputEntityProps` | (keyOrPredicate: string \| ((entity: ChatInputEntityData<ExtraDataType, NodePropsType>, i: number) => boolean), props: ChatInputEntityData<ExtraDataType, NodePropsType> \| ((oldProps: ChatInputEntityData<ExtraDataType, NodePropsType>) => ChatInputEntityData<ExtraDataType, NodePropsType>)) => void | No |  |  |
| `getActiveEntities` | () => ChatInputEntityData<ExtraDataType, NodePropsType>[] | No |  |  |

#### `IEntityNode` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `getEntityData` | () => ChatInputEntityData<ExtraDataType, NodePropsType> | No |  |  |
| `updateEntityData` | (data: ChatInputEntityData<ExtraDataType, NodePropsType>) => void | No |  |  |
| `__pluginId` | string | No |  |  |

#### `IGhostTextNode` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `__content` | string | No |  |  |
| `__id` | string | No |  |  |
| `__allowCommitting` | boolean | Yes |  |  |
| `__componentProps` | ComponentPropsType | Yes |  |  |
| `__exposeText` | boolean | Yes |  |  |

#### `IImperativeControlBase` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `setInputText` | (inputText: string) => void | No |  |  |
| `appendText` | (text: string) => void | No |  |  |
| `prependText` | (text: string) => void | No |  |  |
| `insertTextAtCursor` | (text: string) => void | No |  |  |
| `getInputText` | (transform?: (node: LexicalNode) => string) => string | No |  |  |
| `scrollToBottom` | () => void | No |  |  |
| `moveCursor` | (location: number) => void | No |  |  |

#### `IManualGhostTextBase` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `getGhostText` | () => string \| undefined | No |  |  |
| `setGhostText` | (text: string, exposeText?: boolean, componentProps?: ComponentPropsType, discrete?: boolean) => void | No |  |  |
| `commitGhostText` | (finalText: string, discrete?: boolean) => void | No |  |  |
| `cancelGhostText` | (discrete?: boolean) => void | No |  |  |

#### `PasteUnfurlingPluginBaseProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `entityPluginId` | string | No |  |  |
| `transforms` | PasteUnfurlingTransformFunction<ExtraDataType, NodePropsType>[] | No |  |  |
| `$createEntityNode` | (pluginId: string, text: string, data?: ExtraDataType, entityProps?: NodePropsType, key?: NodeKey) => LexicalNode | No |  |  |

#### `PasteUnfurlingTransformedPart` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `type` | 'entity' | No |  |  |
| `value` | ChatInputEntityData<ExtraDataType, NodePropsType> | No |  |  |

#### `PasteUnfurlingTransformResult` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `handled` | boolean | No |  |  |
| `transformedParts` | PasteUnfurlingTransformedPart<ExtraDataType, NodePropsType>[] | Yes |  |  |
