# @fluentui-copilot/react-snippet `v0.2.23`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-snippet/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `renderSnippet_unstable` | Export | Render the final JSX of Snippet | `export declare const renderSnippet_unstable: (state: SnippetState) => JSXElement;` |
| `Snippet` | React component | React component exported by @fluentui-copilot/react-snippet. | `export declare const Snippet: ForwardRefComponent<SnippetProps>;` |
| `snippetClassNames` | Style / class names | Style / class names for `snippet`. | `export declare const snippetClassNames: SlotClassNames<SnippetSlots>;` |
| `SnippetProps` | Props type | Snippet Props | `export declare type SnippetProps = Omit<ComponentProps<Partial<SnippetSlots>>, 'content'> & Pick<SnippetSlots, 'content'> & {};` |
| `SnippetSlots` | Slots type | Slots type describing the slots of `Snippet`. | `export declare type SnippetSlots = { … }` |
| `SnippetState` | State type | State used in rendering Snippet | `export declare type SnippetState = ComponentState<SnippetSlots>;` |
| `useSnippet_unstable` | React hook | Create the state required to render Snippet. The returned state can be modified with hooks such as useSnippetStyles_unstable, before being passed to renderSnippet_unstable. | `export declare const useSnippet_unstable: (props: SnippetProps, ref: React_2.Ref<HTMLDivElement>) => SnippetState;` |
| `useSnippetStyles_unstable` | React hook | Apply styling to the Snippet slots based on the state | `export declare const useSnippetStyles_unstable: (state: SnippetState) => SnippetState;` |

## Field details

#### `SnippetSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'div'> | No |  |  |
| `header` | Slot<'div'> | Yes |  |  |
| `controls` | Slot<'span'> | Yes |  |  |
| `content` | Slot<'div', 'pre'> | Yes |  |  |
| `footer` | Slot<'div'> | Yes |  |  |
