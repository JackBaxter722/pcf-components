# @fluentui-copilot/react-copilot-chat `v0.13.2`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-copilot-chat/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `AiGeneratedDisclaimer` | React component | React component exported by @fluentui-copilot/react-copilot-chat. | `export declare const AiGeneratedDisclaimer: ForwardRefComponent<AiGeneratedDisclaimerProps>;` |
| `aiGeneratedDisclaimerClassNames` | Style / class names | Style / class names for `aiGeneratedDisclaimer`. | `export declare const aiGeneratedDisclaimerClassNames: SlotClassNames<AiGeneratedDisclaimerSlots>;` |
| `AiGeneratedDisclaimerProps` | Props type | Props type for the `AiGeneratedDisclaimer` component. | `export declare type AiGeneratedDisclaimerProps = ComponentProps<AiGeneratedDisclaimerSlots> & TextProps & CopilotMode & DesignVersion & {};` |
| `AiGeneratedDisclaimerSlots` | Slots type | Slots type describing the slots of `AiGeneratedDisclaimer`. | `export declare type AiGeneratedDisclaimerSlots = { … }` |
| `CopilotChat` | React component | React component exported by @fluentui-copilot/react-copilot-chat. | `export declare const CopilotChat: ForwardRefComponent<CopilotChatProps>;` |
| `copilotChatClassNames` | Style / class names | Style / class names for `copilotChat`. | `export declare const copilotChatClassNames: SlotClassNames<CopilotChatSlots>;` |
| `CopilotChatProps` | Props type | CopilotChat Props | `export declare type CopilotChatProps = ComponentProps<CopilotChatSlots> & {};` |
| `CopilotChatSlots` | Slots type | Slots type describing the slots of `CopilotChat`. | `export declare type CopilotChatSlots = { … }` |
| `CopilotChatState` | State type | State used in rendering CopilotChat | `export declare type CopilotChatState = ComponentState<CopilotChatSlots>;` |
| `CopilotMessage` | React component | React component exported by @fluentui-copilot/react-copilot-chat. | `export declare const CopilotMessage: ForwardRefComponent<CopilotMessageProps>;` |
| `copilotMessageClassNames` | Style / class names | Style / class names for `copilotMessage`. | `export declare const copilotMessageClassNames: SlotClassNames<CopilotMessageSlots>;` |
| `CopilotMessageProps` | Props type | CopilotMessage Props | `export declare type CopilotMessageProps = CopilotMode & Omit<ComponentProps<CopilotMessageSlots>, 'content'> & Pick<CopilotMessageSlots, 'content'> & { … }` |
| `CopilotMessageSlots` | Slots type | Slots type describing the slots of `CopilotMessage`. | `export declare type CopilotMessageSlots = { … }` |
| `CopilotMessageState` | State type | State used in rendering CopilotMessage | `export declare type CopilotMessageState = ComponentState<CopilotMessageSlots> & Required<Pick<CopilotMessageProps, 'mode' \| 'loadingState'>> & { … }` |
| `CopilotMessageV2` | React component | **Deprecated — use CopilotMessage.** React component exported by @fluentui-copilot/react-copilot-chat. | `export declare const CopilotMessageV2: ForwardRefComponent_2<CopilotMessageProps>;` |
| `copilotMessageV2ClassNames` | Style / class names | **Deprecated — use copilotMessageClassNames.** Style / class names for `copilotMessageV2`. | `export declare const copilotMessageV2ClassNames: SlotClassNames_2<CopilotMessageSlots>;` |
| `CopilotMessageV2Props` | Props type | **Deprecated — use CopilotMessageProps.** Props type for the `CopilotMessageV2` component. | `export declare type CopilotMessageV2Props = CopilotMessageProps;` |
| `CopilotMessageV2Slots` | Slots type | **Deprecated — use CopilotMessageSlots.** Slots type describing the slots of `CopilotMessageV2`. | `export declare type CopilotMessageV2Slots = CopilotMessageSlots;` |
| `CopilotMessageV2State` | State type | **Deprecated — use CopilotMessageState.** State type for the internal state of `CopilotMessageV2`. | `export declare type CopilotMessageV2State = CopilotMessageState;` |
| `renderCopilotChat_unstable` | Export | Render the final JSX of CopilotChat | `export declare const renderCopilotChat_unstable: (state: CopilotChatState) => JSXElement;` |
| `renderCopilotMessage_unstable` | Export | Render the final JSX of CopilotMessage | `export declare const renderCopilotMessage_unstable: (state: CopilotMessageState) => JSXElement;` |
| `renderCopilotMessageV2_unstable` | Export | **Deprecated — use renderCopilotMessage_unstable.** Export from @fluentui-copilot/react-copilot-chat. | `export declare const renderCopilotMessageV2_unstable: (state: CopilotMessageState) => JSXElement;` |
| `renderScrollDownButton_unstable` | Export | Render the final JSX of ScrollDownButton | `export declare const renderScrollDownButton_unstable: (state: ScrollDownButtonState) => JSXElement;` |
| `renderSystemMessage_unstable` | Export | Render the final JSX of SystemMessage | `export declare const renderSystemMessage_unstable: (state: SystemMessageState) => JSXElement;` |
| `renderUserMessage_unstable` | Export | Render the final JSX of UserMessage | `export declare const renderUserMessage_unstable: (state: UserMessageState) => JSXElement;` |
| `renderUserMessageV2_unstable` | Export | **Deprecated — use renderUserMessage_unstable.** Export from @fluentui-copilot/react-copilot-chat. | `export declare const renderUserMessageV2_unstable: (state: UserMessageState) => JSXElement;` |
| `ScrollDownButton` | React component | React component exported by @fluentui-copilot/react-copilot-chat. | `export declare const ScrollDownButton: ForwardRefComponent<ScrollDownButtonProps>;` |
| `scrollDownButtonClassNames` | Style / class names | Style / class names for `scrollDownButton`. | `export declare const scrollDownButtonClassNames: SlotClassNames<ScrollDownButtonSlots>;` |
| `ScrollDownButtonProps` | Props type | ScrollDownButton Props | `export declare type ScrollDownButtonProps = ComponentProps<Partial<ScrollDownButtonSlots>> & { … }` |
| `ScrollDownButtonSlots` | Slots type | Slots type describing the slots of `ScrollDownButton`. | `export declare type ScrollDownButtonSlots = { … }` |
| `ScrollDownButtonState` | State type | State used in rendering ScrollDownButton | `export declare type ScrollDownButtonState = ComponentState<ScrollDownButtonSlots> & Partial<Pick<ScrollDownButtonProps, 'isGenerating'>> & { … }` |
| `SystemMessage` | React component | React component exported by @fluentui-copilot/react-copilot-chat. | `export declare const SystemMessage: ForwardRefComponent<SystemMessageProps>;` |
| `systemMessageClassNames` | Style / class names | Style / class names for `systemMessage`. | `export declare const systemMessageClassNames: SlotClassNames<SystemMessageSlots>;` |
| `SystemMessageProps` | Props type | SystemMessage Props | `export declare type SystemMessageProps = ComponentProps<SystemMessageSlots> & CopilotMode & { … }` |
| `SystemMessageSlots` | Slots type | Slots type describing the slots of `SystemMessage`. | `export declare type SystemMessageSlots = { … }` |
| `SystemMessageState` | State type | State used in rendering SystemMessage | `export declare type SystemMessageState = ComponentState<SystemMessageSlots> & Required<Pick<SystemMessageProps, 'mode'>> & {};` |
| `Timestamp` | React component | React component exported by @fluentui-copilot/react-copilot-chat. | `export declare const Timestamp: ForwardRefComponent<TimestampProps>;` |
| `timestampClassNames` | Style / class names | Style / class names for `timestamp`. | `export declare const timestampClassNames: SlotClassNames<TimestampSlots>;` |
| `TimestampProps` | Props type | Timestamp Props | `export declare type TimestampProps = ComponentProps<TimestampSlots> & {};` |
| `TimestampSlots` | Slots type | Slots type describing the slots of `Timestamp`. | `export declare type TimestampSlots = { … }` |
| `TimestampState` | State type | State used in rendering Timestamp | `export declare type TimestampState = TextState & {};` |
| `useAiGeneratedDisclaimerStyles_unstable` | React hook | React hook exported by @fluentui-copilot/react-copilot-chat. | `export declare const useAiGeneratedDisclaimerStyles_unstable: (state: AiGeneratedDisclaimerState) => AiGeneratedDisclaimerState;` |
| `useCopilotChat_unstable` | React hook | Create the state required to render CopilotChat. The returned state can be modified with hooks such as useCopilotChatStyles_unstable, before being passed to renderCopilotChat_unstable. | `export declare const useCopilotChat_unstable: (props: CopilotChatProps, ref: React_2.Ref<HTMLDivElement>) => CopilotChatState;` |
| `useCopilotChatStyles_unstable` | React hook | Apply styling to the CopilotChat slots based on the state | `export declare const useCopilotChatStyles_unstable: (state: CopilotChatState) => CopilotChatState;` |
| `useCopilotMessage_unstable` | React hook | Create the state required to render CopilotMessage. The returned state can be modified with hooks such as useCopilotMessageStyles_unstable, before being passed to renderCopilotMessage_unstable. | `export declare const useCopilotMessage_unstable: (props: CopilotMessageProps, ref: React_2.Ref<HTMLDivElement>) => CopilotMessageState;` |
| `useCopilotMessageStyles_unstable` | React hook | React hook exported by @fluentui-copilot/react-copilot-chat. | `export declare const useCopilotMessageStyles_unstable: (state: CopilotMessageState) => CopilotMessageState;` |
| `useCopilotMessageV2_unstable` | React hook | **Deprecated — use useCopilotMessage_unstable.** React hook exported by @fluentui-copilot/react-copilot-chat. | `export declare const useCopilotMessageV2_unstable: (props: CopilotMessageProps, ref: Ref<HTMLDivElement>) => CopilotMessageState;` |
| `useCopilotMessageV2Styles_unstable` | React hook | **Deprecated — use useCopilotMessageStyles_unstable.** React hook exported by @fluentui-copilot/react-copilot-chat. | `export declare const useCopilotMessageV2Styles_unstable: (state: CopilotMessageState) => CopilotMessageState;` |
| `useMessageAttributes` | React hook | React hook exported by @fluentui-copilot/react-copilot-chat. | `export declare const useMessageAttributes: ( { … }` |
| `UserMessage` | React component | React component exported by @fluentui-copilot/react-copilot-chat. | `export declare const UserMessage: ForwardRefComponent<UserMessageProps>;` |
| `userMessageClassNames` | React hook | React hook exported by @fluentui-copilot/react-copilot-chat. | `export declare const userMessageClassNames: SlotClassNames<UserMessageSlots>;` |
| `UserMessageProps` | Props type | UserMessage Props | `export declare type UserMessageProps = ComponentProps<UserMessageSlots> & { … }` |
| `UserMessageSlots` | Slots type | Slots type describing the slots of `UserMessage`. | `export declare type UserMessageSlots = { … }` |
| `UserMessageState` | State type | State used in rendering UserMessage | `export declare type UserMessageState = ComponentState<Required<UserMessageSlots>>;` |
| `UserMessageV2` | React component | **Deprecated — use UserMessage.** React component exported by @fluentui-copilot/react-copilot-chat. | `export declare const UserMessageV2: ForwardRefComponent_2<UserMessageProps>;` |
| `userMessageV2ClassNames` | React hook | **Deprecated — use copilotMessageClassNames.** React hook exported by @fluentui-copilot/react-copilot-chat. | `export declare const userMessageV2ClassNames: SlotClassNames_2<UserMessageSlots>;` |
| `UserMessageV2Props` | Props type | **Deprecated — use UserMessageProps.** Props type for the `UserMessageV2` component. | `export declare type UserMessageV2Props = UserMessageProps;` |
| `UserMessageV2Slots` | Slots type | **Deprecated — use UserMessageSlots.** Slots type describing the slots of `UserMessageV2`. | `export declare type UserMessageV2Slots = UserMessageSlots;` |
| `UserMessageV2State` | State type | **Deprecated — use UserMessageState.** State type for the internal state of `UserMessageV2`. | `export declare type UserMessageV2State = UserMessageState;` |
| `useScrollDownButton_unstable` | React hook | Create the state required to render ScrollDownButton. The returned state can be modified with hooks such as useScrollDownButtonStyles_unstable, before being passed to renderScrollDownButton_unstable. | `export declare const useScrollDownButton_unstable: (props: ScrollDownButtonProps, ref: React_2.Ref<HTMLButtonElement>) => ScrollDownButtonState;` |
| `useScrollDownButtonStyles_unstable` | React hook | Apply styling to the ScrollDownButton slots based on the state | `export declare const useScrollDownButtonStyles_unstable: (state: ScrollDownButtonState) => ScrollDownButtonState;` |
| `useScrollToBottom` | React hook | React hook exported by @fluentui-copilot/react-copilot-chat. | `export declare const useScrollToBottom: (params: UseScrollToBottomParams) => UseScrollToBottom;` |
| `useSystemMessage_unstable` | React hook | Create the state required to render SystemMessage. The returned state can be modified with hooks such as useSystemMessageStyles_unstable, before being passed to renderSystemMessage_unstable. | `export declare const useSystemMessage_unstable: (props: SystemMessageProps, ref: React_2.Ref<HTMLDivElement>) => SystemMessageState;` |
| `useSystemMessageStyles_unstable` | React hook | Apply styling to the SystemMessage slots based on the state | `export declare const useSystemMessageStyles_unstable: (state: SystemMessageState) => SystemMessageState;` |
| `useTimestampStyles_unstable` | React hook | Apply styling to the Timestamp slots based on the state | `export declare const useTimestampStyles_unstable: (state: TimestampState) => TimestampState;` |
| `useUserMessage_unstable` | React hook | Create the state required to render UserMessage. The returned state can be modified with hooks such as useUserMessageStyles_unstable, before being passed to renderUserMessage_unstable. | `export declare const useUserMessage_unstable: (props: UserMessageProps, ref: React_2.Ref<HTMLDivElement>) => UserMessageState;` |
| `useUserMessageStyles_unstable` | React hook | Apply styling to the UserMessage slots based on the state | `export declare const useUserMessageStyles_unstable: (state: UserMessageState) => UserMessageState;` |
| `useUserMessageV2_unstable` | React hook | **Deprecated — use useUserMessage_unstable.** React hook exported by @fluentui-copilot/react-copilot-chat. | `export declare const useUserMessageV2_unstable: (props: UserMessageProps, ref: Ref<HTMLDivElement>) => UserMessageState;` |
| `useUserMessageV2Styles_unstable` | React hook | **Deprecated — use useUserMessageStyles_unstable.** React hook exported by @fluentui-copilot/react-copilot-chat. | `export declare const useUserMessageV2Styles_unstable: (state: UserMessageState) => UserMessageState;` |

## Field details

#### `AiGeneratedDisclaimerSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'span'> | No |  |  |

#### `CopilotChatSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'div'> | No |  |  |

#### `CopilotMessageProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `announcement` | string | Yes |  |  |
| `defaultFocused` | boolean | Yes |  |  |
| `loadingState` | 'loading' \| 'streaming' \| 'none' | Yes | `none` | The loading state of the message's contents. |

#### `CopilotMessageSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  | The root slot for CopilotMessage |
| `accessibleHeading` | Slot<'h6', 'div'> | Yes |  |  |
| `avatar` | NonNullable<Slot<'div'>> | No |  | The slot for the icon |
| `name` | NonNullable<Slot<'div'>> | No |  | The slot for the name |
| `disclaimer` | Slot<'div'> | Yes |  | The slot for the AI disclaimer |
| `content` | Slot<'div'> | Yes |  | The slot for the message content |
| `footnote` | Slot<'div'> | Yes |  | The slot for the informational footer items |
| `actions` | Slot<'div'> | Yes |  | The slot for the action footer items |
| `progress` | Slot<typeof ProgressBar> | Yes |  | The slot for the progress bar that is shown when content is being streamed |

#### `CopilotMessageState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `nameLineClassName` | string | Yes |  | CSS class for the wrapper container around accessible heading, avatar, name, and disclaimer. |

#### `ScrollDownButtonProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isGenerating` | boolean | Yes |  |  |

#### `ScrollDownButtonSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'button'>> | No |  |  |
| `spinner` | Slot<'svg'> | Yes |  |  |
| `spinnerMaskStroke` | Slot<'circle'> | Yes |  |  |
| `spinnerMaskBackground` | Slot<'circle'> | Yes |  |  |
| `spinnerBase` | Slot<'circle'> | Yes |  |  |
| `icon` | NonNullable<Slot<'span'>> | No |  |  |

#### `ScrollDownButtonState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `maskId` | string | No |  |  |

#### `SystemMessageProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `defaultFocused` | boolean | Yes |  |  |
| `announcement` | string | Yes |  |  |

#### `SystemMessageSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'div'> | No |  |  |
| `icon` | Slot<'span'> | Yes |  |  |
| `message` | Slot<'span'> | Yes |  |  |
| `accessibleHeading` | Slot<'h6', 'div'> | Yes |  |  |

#### `TimestampSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | TextSlots['root'] | No |  |  |

#### `useMessageAttributes` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `id` | string | No |  |  |
| `defaultFocused` | boolean \| undefined | Yes |  |  |
| `data-tabster` | string \| undefined | No |  |  |
| `role` | string | No |  |  |
| `tabIndex` | number | No |  |  |
| `aria-labelledby` | string | No |  |  |

#### `UserMessageProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `announcement` | string | Yes |  |  |

#### `UserMessageSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  | The root slot for UserMessage |
| `accessibleHeading` | Slot<'h5', 'div'> | Yes |  |  |
| `timestamp` | Slot<'span'> | Yes |  | The slot for the timestamp of the message |
| `actionBarAccessibleButton` | Slot<'button'> | Yes |  | The slot for the accessible button |
| `actionBar` | Slot<typeof Toolbar> | Yes |  | The slot for the action bar above the message |
| `message` | NonNullable<Slot<'div'>> | Yes |  | The slot for the message content. UserMessage's children are forwarded to this slot. |
