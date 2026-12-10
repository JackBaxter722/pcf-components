# @fluentui-copilot/react-prompt-listbox `v0.11.2`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-prompt-listbox/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `OnOpenChangeData` | Type | Type from @fluentui-copilot/react-prompt-listbox. | `export declare type OnOpenChangeData = (EventData<'click', React_2.MouseEvent<HTMLSpanElement>> \| EventData<'focus', React_2.FocusEvent<HTMLSpanElement>> \| Eve…` |
| `UsePromptListboxFunctionality` | Type | Type from @fluentui-copilot/react-prompt-listbox. | `export declare type UsePromptListboxFunctionality<ContainerElementType extends HTMLElement> = { … }` |
| `usePromptListboxFunctionality` | React hook | React hook exported by @fluentui-copilot/react-prompt-listbox. | `export declare function usePromptListboxFunctionality<TriggerElementType extends HTMLElement = HTMLSpanElement, ContainerElementType extends HTMLElement = HTML…` |
| `UsePromptListboxFunctionalityParams` | Type | Type from @fluentui-copilot/react-prompt-listbox. | `export declare type UsePromptListboxFunctionalityParams = UseInputListboxFunctionalityParams & { … }` |

## Field details

#### `OnOpenChangeData` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `open` | boolean | No |  |  |

#### `UsePromptListboxFunctionality` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `promptListbox` | JSXElement | No |  | Component to be rendered in the Input component. This should be passed to the listbox prop. |
| `triggerProps` | { ref: React_2.MutableRefObject<HTMLSpanElement \| null>; /** * Whether the listbox is being used to go through options or the user is currently typing. */ isInSelectionMode: boolean; } & Required<Pick<EditorInputProps, 'onBlur' \| 'onFocus' \| 'onKeyDown'>> | No |  | Props to be spread in the PromptInput, these props are needed for the keyboard behavior to work correctly. |
| `containerRef` | React_2.MutableRefObject<ContainerElementType \| null> | No |  | Ref used to point which element the listbox should be anchored to. Most use cases will provide this prop to the PromptInput's EditorInput (since this is the root slot, this is provided directly to the component and not the slot). Note: If the containerRef is the same as the trigger, the ref provided in triggerProps needs to be merged with this one using `useMergedRefs(containerRef, triggerProps.ref);` |
| `cursorPositionPlugin` | JSXElement | No |  | Plugin used to tell where the cursor is in the EditorInput, this is important for the keyboard behavior. This should be passed as children in the PromptInput. |

#### `UsePromptListboxFunctionalityParams` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `open` | boolean | Yes |  |  |
| `defaultOpen` | boolean | Yes |  |  |
| `onOpenChange` | EventHandler<OnOpenChangeData> | Yes |  |  |
| `positioning` | PositioningShorthand | Yes |  |  |
| `fluid` | boolean | Yes | `false` | Whether the listbox's width should take all the available space or only the required space. |
| `listboxProps` | Partial<InputListboxProps> & { ref?: React_2.RefObject<HTMLDivElement \| null>; } | Yes |  | Props to be passed to the InputListbox component |
| `allowArrowUpNavigation` | boolean | Yes | `false` | Whether to allow reaching the listbox options by arrowing up at the start of the input. Note, this prop is meant to be used with the following positioning props: ```ts usePromptListboxFunctionality({ positioning: { position: 'above', fallbackPositions: ['above'] } }); ``` This is useful when using PromptListbox with other components such as ChatInput since the input will always stay at the bottom therefore the listbox would always get cut. |
| `inline` | boolean | Yes |  | Whether to render the listbox inline or use a portal. |


## Additional documented internals

_JSDoc comments found in the file that aren't attached to an exported member above — non-exported helper types, union-member fields, overload branches, etc._

| Line | Declares | Description |
| --- | --- | --- |
| 68 | `isInSelectionMode: boolean;` | Whether the listbox is being used to go through options or the user is currently typing. |
