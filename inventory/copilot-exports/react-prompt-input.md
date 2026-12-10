# @fluentui-copilot/react-prompt-input `v0.11.2`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-prompt-input/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `PromptInput` | React component | React component exported by @fluentui-copilot/react-prompt-input. | `export declare const PromptInput: ForwardRefComponent<PromptInputProps>;` |
| `promptInputClassNames` | Style / class names | Style / class names for `promptInput`. | `export declare const promptInputClassNames: SlotClassNames<PromptInputSlots>;` |
| `PromptInputLineMode` | Type | Type from @fluentui-copilot/react-prompt-input. | `export declare type PromptInputLineMode = 'singleline' \| 'multiline';` |
| `PromptInputLineModeData` | Type | Type from @fluentui-copilot/react-prompt-input. | `export declare type PromptInputLineModeData = { … }` |
| `PromptInputProps` | Props type | PromptInput Props | `export declare type PromptInputProps = ComponentProps<Partial<PromptInputSlots>, 'editor'> & CopilotMode & DesignVersion & { … }` |
| `PromptInputSlots` | Slots type | Slots type describing the slots of `PromptInput`. | `export declare type PromptInputSlots = { … }` |
| `PromptInputState` | State type | State used in rendering Input | `export declare type PromptInputState = ComponentState<PromptInputSlots> & Required<Pick<PromptInputProps, 'appearance' \| 'lineMode' \| 'fluid' \| 'designVersion'…` |
| `PromptInputSubmitEvents` | Type | Type from @fluentui-copilot/react-prompt-input. | `export declare type PromptInputSubmitEvents = React.MouseEvent<HTMLButtonElement> \| React.KeyboardEvent<HTMLSpanElement>;` |
| `PromptInputValueData` | Type | Data passed to the `onChange` callback when the chat input's value changes. | `export declare type PromptInputValueData = { … }` |
| `renderPromptInput_unstable` | Export | Render the final JSX of PromptInput | `export declare const renderPromptInput_unstable: (state: PromptInputState) => JSXElement;` |
| `usePromptInput_unstable` | React hook | Create the state required to render PromptInput. The returned state can be modified with hooks such as usePromptInputStyles_unstable, before being passed to renderPromptInput_unstable. | `export declare const usePromptInput_unstable: (props: PromptInputProps, ref: React_2.Ref<HTMLSpanElement>) => PromptInputState;` |
| `usePromptInputStyles_unstable` | React hook | Apply styling to the PromptInput slots based on the state | `export declare const usePromptInputStyles_unstable: (state: PromptInputState) => PromptInputState;` |

## Field details

#### `PromptInputLineModeData` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `lineMode` | PromptInputLineMode | No |  |  |

#### `PromptInputProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `appearance` | 'inline' \| 'elevated' | Yes | `'inline'` | Appearance of the input. |
| `onSubmit` | (ev: PromptInputSubmitEvents, data: PromptInputValueData) => void | Yes |  | Callback for when the user submits the value. |
| `disabled` | boolean | Yes |  |  |
| `maxLength` | number | Yes |  |  |
| `showCount` | boolean | Yes |  |  |
| `disableSend` | boolean | Yes | `false` | Disables the send button. |
| `characterCount` | number | Yes |  | Overrides the default character count calculation. |
| `characterLimitErrorMessage` | string | Yes |  | The error message to display when the maxLength is exceeded. |
| `characterCountVisibilityThreshold` | number | Yes | `0.1` | The percentage of remaining characters for the character count to be visible, in the range [0,1] |
| `listbox` | JSXElement | Yes |  | When using the usePromptListboxFunctionality, the resulting component should be passed to this prop in order to correctly place it within the PromptInput. |
| `isInSelectionMode` | boolean | Yes |  | When using the PromptListbox, this lets PromptInput know if the user is interacting with the options. This is useful to avoid sending the prompt when an option was selected. Note: This is provided by the hook `usePromptListboxFunctionality`. |
| `dismissable` | boolean | Yes | `false` | Whether to show the dismiss button. |
| `divider` | JSXElement | Yes |  | Divider that separates the actions and the send & dismiss buttons. |
| `lineMode` | PromptInputLineMode | Yes | `singleline` | Line mode used to render the PromptInput. When passing a value to this prop, the line mode becomes controlled and no longer changes automatically. |
| `onLineModeChange` | (data: PromptInputLineModeData) => void | Yes |  | Callback that will get triggered if the line mode changes from multi vs single line. |
| `fluid` | boolean | Yes | `true` | Whether the PromptInput should take the container's width. If this is set to false, the PromptInput will adjust its width to fit-content. |
| `trapFocus` | boolean | Yes | `true` | Whether the PromptInput should trap focus or not. |
| `hideSendWhenEmpty` | boolean | Yes | `false` | Hide the send button when the ChatInput is empty. |

#### `PromptInputSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `editor` | NonNullable<Slot<typeof EditorInput>> | No |  |  |
| `actions` | NonNullable<Slot<'span'>> | No |  |  |
| `count` | Slot<'span'> | Yes |  |  |
| `send` | Slot<typeof SendButton> | Yes |  |  |
| `dismiss` | Slot<typeof Button> | Yes |  |  |
| `attachments` | Slot<'span'> | Yes |  |  |
| `media` | Slot<'span'> | Yes |  |  |
| `errorMessage` | Slot<'span'> | Yes |  |  |
| `errorMessageIcon` | Slot<'span'> | Yes |  |  |
| `messageBar` | Slot<typeof MessageBar> | Yes |  |  |
| `inputWrapper` | NonNullable<Slot<'div'>> | No |  |  |
| `status` | Slot<'div'> | Yes |  |  |
| `contentBefore` | Slot<'span'> | Yes |  |  |

#### `PromptInputState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `disabled` | boolean | No |  |  |
| `hasEditorFocus` | boolean | No |  |  |

#### `PromptInputValueData` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `value` | string | No |  |  |
