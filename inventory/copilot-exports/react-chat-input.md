# @fluentui-copilot/react-chat-input `v0.16.3`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-chat-input/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `ChatInput` | React component | React component exported by @fluentui-copilot/react-chat-input. | `export declare const ChatInput: ForwardRefComponent<ChatInputProps>;` |
| `chatInputClassNames` | Style / class names | Style / class names for `chatInput`. | `export declare const chatInputClassNames: SlotClassNames<Omit<ChatInputSlots, 'expandButtonTooltip'>>;` |
| `ChatInputLineMode` | Type | Type from @fluentui-copilot/react-chat-input. | `export declare type ChatInputLineMode = 'auto' \| 'multi' \| 'single' \| 'responsive';` |
| `ChatInputLineModeData` | Type | Type from @fluentui-copilot/react-chat-input. | `export declare type ChatInputLineModeData = { … }` |
| `ChatInputProps` | Props type | ChatInput Props | `export declare type ChatInputProps = ComponentProps<Partial<ChatInputSlots>, 'editor'> & CopilotMode & DesignVersion & { … }` |
| `ChatInputSlots` | Slots type | Slots type describing the slots of `ChatInput`. | `export declare type ChatInputSlots = { … }` |
| `ChatInputState` | State type | State used in rendering ChatInput | `export declare type ChatInputState = ComponentState<ChatInputSlots> & Required<Pick<ChatInputProps, 'designVersion' \| 'disableSend' \| 'expanded' \| 'maxNumberOf…` |
| `ChatInputSubmitEvents` | Type | Possible event types for submit event | `export declare type ChatInputSubmitEvents = React_2.MouseEvent<HTMLButtonElement> \| React_2.KeyboardEvent<HTMLSpanElement>;` |
| `ExpandButton` | React component | React component exported by @fluentui-copilot/react-chat-input. | `export declare const ExpandButton: ForwardRefComponent<ExpandButtonProps>;` |
| `expandButtonClassNames` | Style / class names | Style / class names for `expandButton`. | `export declare const expandButtonClassNames: SlotClassNames<ExpandButtonSlots>;` |
| `ExpandButtonProps` | Props type | Props type for the `ExpandButton` component. | `export declare type ExpandButtonProps = ButtonProps & { … }` |
| `ExpandButtonSlots` | Slots type | Slots type describing the slots of `ExpandButton`. | `export declare type ExpandButtonSlots = ButtonSlots;` |
| `ExpandButtonState` | State type | State type for the internal state of `ExpandButton`. | `export declare type ExpandButtonState = ButtonState_2 & Required<Pick<ExpandButtonProps, 'expanded'>>;` |
| `renderChatInput_unstable` | Export | Render the final JSX of ChatInput | `export declare const renderChatInput_unstable: (state: ChatInputState) => JSXElement;` |
| `renderExpandButton_unstable` | Export | Export from @fluentui-copilot/react-chat-input. | `export declare const renderExpandButton_unstable: (state: ButtonState) => JSXElement;` |
| `useChatInput_unstable` | React hook | Create the state required to render ChatInput. The returned state can be modified with hooks such as useChatInputStyles_unstable, before being passed to renderChatInput_unstable. | `export declare const useChatInput_unstable: (props: ChatInputProps, ref: React_2.Ref<HTMLSpanElement>) => ChatInputState;` |
| `useChatInputStyles_unstable` | React hook | Apply styling to the ChatInput slots based on the state | `export declare const useChatInputStyles_unstable: (state: ChatInputState) => ChatInputState;` |
| `useExpandButton_unstable` | React hook | React hook exported by @fluentui-copilot/react-chat-input. | `export declare const useExpandButton_unstable: (props: ExpandButtonProps, ref: React_2.Ref<HTMLButtonElement \| HTMLAnchorElement>) => ExpandButtonState;` |
| `useExpandButtonStyles_unstable` | React hook | React hook exported by @fluentui-copilot/react-chat-input. | `export declare const useExpandButtonStyles_unstable: (state: ExpandButtonState) => ExpandButtonState;` |

## Field details

#### `ChatInputLineModeData` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `lineMode` | ChatInputLineMode | No |  |  |

#### `ChatInputProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `disabled` | boolean | Yes |  |  |
| `maxLength` | number | Yes |  |  |
| `characterLimitErrorMessage` | string | Yes |  | The error message to display when the maxLength is exceeded. |
| `characterCountVisibilityThreshold` | number | Yes | `0.1` | The percentage of remaining characters for the character count to be visible, in the range [0,1] |
| `characterCount` | number | Yes |  | Overrides the default character count calculation. |
| `isSending` | boolean | Yes |  | Prop to check whether the query is sending. |
| `onSubmit` | (ev: ChatInputSubmitEvents, data: EditorInputValueData) => void | Yes |  | Callback for when the user submits the value. |
| `onStop` | (ev: ChatInputSubmitEvents) => void | Yes |  | Callback for when the Stop button is clicked. |
| `showCount` | boolean | Yes |  | Use this to override the default display of the count slot. By default, the character count will be hidden until the character count threshold is reached. |
| `appearance` | ChatInputLineMode | Yes | `'multi'` | `auto` and `responsive` will automatically switch between single and multi line based on the content. `auto` will expand to multi line when the input is focused or the value is not empty. `responsive` will expand to multi line when the content is too long to fit in the input. Both `auto` and `responsive` will expand to multi line when attachments are present. `multi` or `single` are considered controlled states and the layout will not change automatically. `onLineModeChange` will be called when the layout would have changed in `responsive` mode. |
| `disableSend` | boolean | Yes | `false` | Disables the send button. |
| `hideSendWhenEmpty` | boolean | Yes | `false` | Hide the send button when the ChatInput is empty. |
| `charactersRemainingMessage` | CharactersRemainingMessageCallback | Yes |  | Callback used to announce for screenreaders how many characters are remaining in the limit before the max character count threshold is reached. |
| `listbox` | JSXElement | Yes |  | Render a listbox inline with the ChatInput as the next tabstop after the `editor` slot. Should be paired with `isInSelectionMode` to prevent submitting the ChatInput when an option is selected. |
| `isInSelectionMode` | boolean | Yes |  | When using a menu in the listbox prop, this lets ChatInput know if the user is interacting with the options. This is useful to avoid submitting the input when an option was selected. Note: This is typically provided by hooks like `usePromptListboxFunctionality` or `useGroundingMenuFunctionality`. |
| `onLineModeChange` | (newState: ChatInputLineModeData) => void | Yes |  | Callback that will be triggered when the line mode changes between multi and single line. If the `appearance` prop is controlled by setting it to `single` or `multi`, the lineMode will not automatically change. In that case, this callback will still fire and indicate when the line mode would have changed if `responsive` was used. |
| `defaultExpanded` | boolean | Yes | `false` | Defines whether the `ChatInput` is initially in an expanded state or not when rendered. |
| `expanded` | boolean | Yes | `false` | Defines the controlled expanded state of the `ChatInput`. If passed, `ChatInput` ignores the `defaultExpanded` property. |
| `expandButtonLineVisibilityThreshold` | number | Yes | `undefined` | Defines the maximum number of lines that the input can have before showing the expand button. If the input exceeds this number of lines, the expand button will be shown. If no value is provided, the expandable behavior will not be triggered. |
| `maxNumberOfLinesWhenCollapsed` | number | Yes | `10` | Defines the maximum number of lines that the input can have when not yet expanded. |
| `onExpandButtonVisibleChange` | (data: ChatInputExpandableButtonVisibleData) => void | Yes |  | Callback function that is called when expand button is rendered or removed. |

#### `ChatInputSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `inputWrapper` | NonNullable<Slot<'div'>> | No |  |  |
| `editor` | NonNullable<Slot<typeof EditorInput>> | No |  |  |
| `count` | Slot<'span'> | Yes |  |  |
| `contentBefore` | Slot<'div'> | Yes |  |  |
| `attachments` | Slot<'div'> | Yes |  |  |
| `actions` | NonNullable<Slot<'span'>> | No |  |  |
| `errorMessage` | Slot<'span'> | Yes |  |  |
| `errorMessageIcon` | Slot<'span'> | Yes |  |  |
| `banner` | Slot<'div'> | Yes |  |  |
| `send` | NonNullable<Slot<typeof SendButton>> | Yes |  |  |
| `status` | Slot<'div'> | Yes |  |  |
| `expandButton` | Slot<typeof ExpandButton> | Yes |  |  |
| `expandButtonTooltip` | Slot<React_2.FC<Partial<TooltipProps>>> | Yes |  |  |

#### `ChatInputState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `collapsed` | boolean | Yes |  |  |
| `currentCharacterCount` | number | Yes |  |  |
| `disabled` | boolean | No |  |  |
| `hasEditorFocus` | boolean | No |  |  |
| `characterCountExceeded` | boolean | Yes |  |  |
| `editableContentLineHeight` | number | No |  |  |

#### `ExpandButtonProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `defaultExpanded` | boolean | Yes | `false` | Defines whether the `ExpandButton` is initially in an expanded state or not when rendered. |
| `expanded` | boolean | Yes | `false` | Defines the controlled expanded state of the `ExpandButton`. If passed, `ExpandButton` ignores the `defaultExpanded` property. This should only be used if the expanded state is to be controlled at a higher level and there is a plan to pass the correct value based on handling `onClick` events and re-rendering. |


## Additional documented internals

_JSDoc comments found in the file that aren't attached to an exported member above — non-exported helper types, union-member fields, overload branches, etc._

| Line | Declares | Description |
| --- | --- | --- |
| 26 | `declare type CharactersRemainingMessageCallback = (charactersRemaining: number) => string;` | Type of function to create announcement for number of characters remaining |
| 35 | `declare type ChatInputExpandableButtonVisibleData =` | Data passed to the expand button's visibility callback when the expand button becomes visible or hidden. |
