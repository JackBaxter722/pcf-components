# @fluentui-copilot/react-textarea `v0.11.7`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-textarea/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `renderTextarea_unstable` | Export | Render the final JSX of Textarea | `export declare const renderTextarea_unstable: (state: TextareaState) => JSXElement;` |
| `Textarea` | React component | React component exported by @fluentui-copilot/react-textarea. | `export declare const Textarea: ForwardRefComponent<TextareaProps>;` |
| `textareaClassNames` | Style / class names | Style / class names for `textarea`. | `export declare const textareaClassNames: SlotClassNames<TextareaSlots>;` |
| `TextareaProps` | Props type | Textarea Props | `export declare type TextareaProps = Omit<ComponentProps<Partial<TextareaSlots>, 'textarea'>, 'defaultValue' \| 'onChange' \| 'onSubmit' \| 'size' \| 'value'> & Cop…` |
| `TextareaSlots` | Slots type | Slots type describing the slots of `Textarea`. | `export declare type TextareaSlots = { … }` |
| `TextareaState` | State type | State used in rendering Textarea | `export declare type TextareaState = ComponentState<TextareaSlots> & Required<Pick<TextareaProps, 'appearance' \| 'disabled' \| 'mode' \| 'disableSend'>> & { … }` |
| `TextareaSubmitEvents` | Type | Possible event types for submit event | `export declare type TextareaSubmitEvents = React.MouseEvent<HTMLButtonElement> \| React.KeyboardEvent<HTMLTextAreaElement>;` |
| `TextareaValueData` | Type | Data passed to the `onChange` callback when the textarea's value changes. | `export declare type TextareaValueData = { … }` |
| `useTextarea_unstable` | React hook | Create the state required to render Textarea. The returned state can be modified with hooks such as useTextareaStyles_unstable, before being passed to renderTextarea_unstable. | `export declare const useTextarea_unstable: (props: TextareaProps, ref: React_2.Ref<HTMLTextAreaElement>) => TextareaState;` |
| `useTextareaStyles_unstable` | React hook | Apply styling to the Textarea slots based on the state | `export declare const useTextareaStyles_unstable: (state: TextareaState) => TextareaState;` |

## Field details

#### `TextareaProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `defaultValue` | string | Yes |  | The default value of the Textarea. |
| `characterCount` | number | Yes |  | Overrides the default character count calculation. This should always be set when overriding the textarea slot. |
| `onChange` | (ev: React.ChangeEvent<HTMLTextAreaElement>, data: TextareaValueData) => void | Yes |  | Callback for when the user changes the value. |
| `onSubmit` | (ev: TextareaSubmitEvents, data: TextareaValueData) => void | Yes |  | Callback for when the user submits the value. |
| `showCount` | boolean | Yes |  | Use this to override the default display of the count slot. Defaults to true in canvas mode, and false in sidecar mode. |
| `value` | string | Yes |  | The value of the Textarea. |
| `appearance` | 'single' \| 'multi' | Yes |  |  |
| `disableSend` | boolean | Yes | `false` | Disables the send button. |

#### `TextareaSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `textarea` | NonNullable<Slot<'textarea'>> | No |  |  |
| `count` | Slot<'span'> | Yes |  |  |
| `contentAfter` | NonNullable<Slot<'span'>> | No |  |  |
| `send` | Slot<typeof Button> | Yes |  |  |

#### `TextareaState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `hasTextareaFocus` | boolean | No |  |  |

#### `TextareaValueData` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `value` | string | No |  |  |
