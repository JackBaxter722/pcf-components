# @fluentui-copilot/react-send-button `v0.1.7`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-send-button/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `renderSendButton_unstable` | Export | Render the final JSX of SendButton | `export declare const renderSendButton_unstable: (state: SendButtonState) => JSXElement;` |
| `SendButton` | React component | React component exported by @fluentui-copilot/react-send-button. | `export declare const SendButton: ForwardRefComponent<SendButtonProps>;` |
| `sendButtonClassNames` | Style / class names | Style / class names for `sendButton`. | `export declare const sendButtonClassNames: SlotClassNames<SendButtonSlots>;` |
| `SendButtonProps` | Props type | SendButton Props | `export declare type SendButtonProps = ComponentProps<Partial<SendButtonSlots>> & Pick<ButtonProps, 'appearance' \| 'disabled' \| 'disabledFocusable' \| 'iconPosit…` |
| `SendButtonSlots` | Slots type | Slots type describing the slots of `SendButton`. | `export declare type SendButtonSlots = { … }` |
| `SendButtonState` | State type | State used in rendering SendButton | `export declare type SendButtonState = ComponentState<SendButtonSlots> & Pick<ButtonState, 'appearance' \| 'disabled' \| 'disabledFocusable' \| 'iconPosition' \| 's…` |
| `useSendButton_unstable` | React hook | Create the state required to render SendButton. The returned state can be modified with hooks such as useSendButtonStyles_unstable, before being passed to renderSendButton_unstable. | `export declare const useSendButton_unstable: (props: SendButtonProps, ref: React_2.Ref<HTMLButtonElement \| HTMLAnchorElement>) => SendButtonState;` |
| `useSendButtonStyles_unstable` | React hook | Apply styling to the SendButton slots based on the state | `export declare const useSendButtonStyles_unstable: (state: SendButtonState) => SendButtonState;` |

## Field details

#### `SendButtonProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isSending` | boolean | Yes |  | Checks whether query is sending. |
| `isSendIconFilled` | boolean | Yes |  |  |
| `isDictationActive` | boolean | Yes |  |  |

#### `SendButtonSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<ARIAButtonSlotProps<'a'>>> | No |  |  |
| `sendIcon` | NonNullable<Slot<'span'>> | No |  |  |
| `stopIcon` | Slot<'span'> | Yes |  |  |
| `stopBackground` | NonNullable<Slot<'div'>> | No |  | Stop button's circle background |
| `sendButtonMotion` | NonNullable<Slot<PresenceMotionSlotProps>> | No |  |  |
| `stopButtonMotion` | NonNullable<Slot<PresenceMotionSlotProps>> | No |  |  |
| `stopBackgroundMotion` | NonNullable<Slot<PresenceMotionSlotProps>> | No |  |  |

#### `SendButtonState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isButtonMotionRunning` | boolean | Yes |  |  |
