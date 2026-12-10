# @fluentui-copilot/react-editor-input `v0.6.2`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-editor-input/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `AnimatedPlaceholder` | React component | React component exported by @fluentui-copilot/react-editor-input. | `export declare const AnimatedPlaceholder: ForwardRefComponent<AnimatedPlaceholderProps>;` |
| `animatedPlaceholderClassNames` | Style / class names | Style / class names for `animatedPlaceholder`. | `export declare const animatedPlaceholderClassNames: SlotClassNames<Omit<AnimatedPlaceholderSlots, 'motion'>>;` |
| `AnimatedPlaceholderProps` | Props type | AnimatedPlaceholder Props | `export declare type AnimatedPlaceholderProps = ComponentProps<Partial<AnimatedPlaceholderSlots>> & { … }` |
| `AnimatedPlaceholderSlots` | Slots type | Slots type describing the slots of `AnimatedPlaceholder`. | `export declare type AnimatedPlaceholderSlots = { … }` |
| `AnimatedPlaceholderState` | State type | State used in rendering AnimatedPlaceholder | `export declare type AnimatedPlaceholderState = ComponentState<AnimatedPlaceholderSlots>;` |
| `EditorInput` | React component | React component exported by @fluentui-copilot/react-editor-input. | `export declare const EditorInput: ForwardRefComponent<EditorInputProps>;` |
| `editorInputClassNames` | Style / class names | Style / class names for `editorInput`. | `export declare const editorInputClassNames: SlotClassNames<EditorInputSlots>;` |
| `EditorInputContextValues` | Type | Type from @fluentui-copilot/react-editor-input. | `export declare type EditorInputContextValues = { … }` |
| `EditorInputProps` | Props type | EditorInput Props | `export declare type EditorInputProps = Omit<ComponentProps<Partial<EditorInputSlots>, 'input'>, 'onChange' \| 'onPaste' \| 'defaultValue' \| 'onSubmit'> & { … }` |
| `EditorInputSlots` | Slots type | Slots type describing the slots of `EditorInput`. | `export declare type EditorInputSlots = { … }` |
| `EditorInputState` | State type | State used in rendering EditorInput | `export declare type EditorInputState = ComponentState<EditorInputSlots> & Required<Pick<EditorInputProps, 'disabled' \| 'textPlugin' \| 'history' \| 'trimWhiteSpa…` |
| `EditorInputValueData` | Type | Data passed to the `onChange` callback when the chat input's value changes. | `export declare type EditorInputValueData = { … }` |
| `renderAnimatedPlaceholder_unstable` | Export | Render the final JSX of AnimatedPlaceholder | `export declare const renderAnimatedPlaceholder_unstable: (state: AnimatedPlaceholderState) => JSXElement;` |
| `renderEditorInput_unstable` | Export | Render the final JSX of EditorInput | `export declare const renderEditorInput_unstable: (state: EditorInputState, contextValues: EditorInputContextValues) => JSXElement;` |
| `useAnimatedPlaceholder_unstable` | React hook | Create the state required to render AnimatedPlaceholder. The returned state can be modified with hooks such as useAnimatedPlaceholderStyles_unstable, before being passed to renderAnimatedPlaceholder_unstable. | `export declare const useAnimatedPlaceholder_unstable: (props: AnimatedPlaceholderProps, ref: React_2.Ref<HTMLDivElement>) => AnimatedPlaceholderState;` |
| `useAnimatedPlaceholderStyles_unstable` | React hook | Apply styling to the AnimatedPlaceholder slots based on the state | `export declare const useAnimatedPlaceholderStyles_unstable: (state: AnimatedPlaceholderState) => AnimatedPlaceholderState;` |
| `useEditorInput_unstable` | React hook | Create the state required to render EditorInput. The returned state can be modified with hooks such as useEditorInputStyles_unstable, before being passed to renderEditorInput_unstable. | `export declare const useEditorInput_unstable: (props: EditorInputProps, ref: React_2.Ref<HTMLSpanElement>) => EditorInputState;` |
| `useEditorInputContextValues` | React hook | React hook exported by @fluentui-copilot/react-editor-input. | `export declare function useEditorInputContextValues(state: EditorInputState): EditorInputContextValues;` |
| `useEditorInputStyles_unstable` | React hook | Apply styling to the EditorInput slots based on the state | `export declare const useEditorInputStyles_unstable: (state: EditorInputState) => EditorInputState;` |
| `useInputClassName` | React hook | React hook exported by @fluentui-copilot/react-editor-input. | `export declare const useInputClassName: () => string;` |
| `useLexicalStyles` | React hook | React hook exported by @fluentui-copilot/react-editor-input. | `export declare const useLexicalStyles: () => Record<"paragraph", string>;` |
| `usePlaceholderClassName` | React hook | React hook exported by @fluentui-copilot/react-editor-input. | `export declare const usePlaceholderClassName: () => string;` |

## Field details

#### `AnimatedPlaceholderProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `placeholderValue` | string | No |  | The placeholder value to animate. |

#### `AnimatedPlaceholderSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `motion` | NonNullable<Slot<PresenceMotionSlotProps>> | No |  |  |
| `placeholder` | NonNullable<Slot<'div'>> | No |  |  |

#### `EditorInputContextValues` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `lexicalComposer` | LexicalComposerContextWithEditor | No |  |  |

#### `EditorInputProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `disabled` | boolean | Yes |  |  |
| `defaultValue` | string \| (() => void) | Yes |  | If defaultValue is a string, it will be added to the input on first render. If defaultValue is a function, it can call lexical $ functions to imperatively set the initial content with more complex nodes. |
| `onDefaultValueSet` | (defaultValue: string) => void | Yes |  | Called when the default value is given to the editor. If `defaultValue` was a function, this will be called with the state of the editor after calling that function. If `defaultValue` was a string, this will be called with the same string. |
| `onChange` | (ev: any, data: EditorInputValueData) => void | Yes |  | Callback for when the user changes the value. TODO: Add proper event type for callback |
| `onPaste` | (ev: ClipboardEvent) => void | Yes |  | Callback for when content is pasted into the Editor. |
| `trimWhiteSpace` | boolean | Yes | `false` | When true, the input will be cleared when only whitespace is remaining. |
| `customNodes` | InitialConfigType['nodes'] | Yes |  | Used to register any custom nodes used by plugins added. Can also be used to override the default nodes. |
| `textPlugin` | typeof LexicalPlainTextPlugin | Yes | `LexicalPlainTextPlugin` | The plugin which is in charge of initializing Lexical and is given the `input` and `placeholder` slots |
| `history` | boolean | Yes | `true` | Controls whether history is tracked to provide undo and redo functionality |
| `editorRef` | React.RefObject<LexicalEditor \| null> | Yes |  |  |
| `customTheme` | InitialConfigType['theme'] | Yes |  | Customize the default styles of elements inserted by Lexical in the editor. |
| `isSentinelNodeEnabled` | boolean | Yes | `true` | Whether or not to enable the sentinel node. The sentinel node is a node that is inserted at the end of the editor The SentinelNode fixes a Safari bug in lexical versions below 0.20.1 |

#### `EditorInputSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'span'>> | No |  |  |
| `input` | NonNullable<Slot<'span'>> | No |  |  |
| `placeholderValue` | Slot<'span'> | Yes |  |  |

#### `EditorInputState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `handleOnChange` | (value: string) => void | No |  |  |
| `lexicalEditor` | LexicalEditor | No |  |  |
| `lexicalInitialConfig` | InitialConfigType | No |  |  |

#### `EditorInputValueData` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `value` | string | No |  |  |
