# @fluentui-copilot/react-input-listbox `v0.4.7`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-input-listbox/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `ActiveOptionChangeData` | Type | Type from @fluentui-copilot/react-input-listbox. | `export declare type ActiveOptionChangeData = EventData<'change', ActiveDescendantChangeEvent> & { … }` |
| `InputListbox` | React component | React component exported by @fluentui-copilot/react-input-listbox. | `export declare const InputListbox: ForwardRefComponent<InputListboxProps>;` |
| `InputListboxAction` | Type | enum of actions available in any type of managed dropdown control e.g. combobox, select, datepicker, menu | `export declare type InputListboxAction = 'CloseSelect' \| 'First' \| 'Last' \| 'Next' \| 'None' \| 'PageDown' \| 'PageUp' \| 'Previous' \| 'Select' \| 'Tab' \| 'Type';` |
| `InputListboxActionData` | Type | Type from @fluentui-copilot/react-input-listbox. | `export declare type InputListboxActionData = { … }` |
| `inputListboxClassNames` | Style / class names | Style / class names for `inputListbox`. | `export declare const inputListboxClassNames: SlotClassNames<InputListboxSlots>;` |
| `InputListboxContext` | Export | Export from @fluentui-copilot/react-input-listbox. | `export declare const InputListboxContext: Context<InputListboxContextValue \| undefined>;` |
| `InputListboxContextValue` | Type | Type from @fluentui-copilot/react-input-listbox. | `export declare type InputListboxContextValue = Pick<InputListboxState, 'getOptionById' \| 'getOptionsMatchingValue' \| 'registerOption' \| 'selectedOptions' \| 'se…` |
| `InputListboxContextValues` | Type | Type from @fluentui-copilot/react-input-listbox. | `export declare type InputListboxContextValues = { … }` |
| `InputListboxProps` | Props type | InputListbox Props | `export declare type InputListboxProps = ComponentProps<InputListboxSlots> & DesignVersion & { … }` |
| `InputListboxProvider` | Export | Export from @fluentui-copilot/react-input-listbox. | `export declare const InputListboxProvider: Provider<InputListboxContextValue \| undefined> & FC<ProviderProps<InputListboxContextValue \| undefined>>;` |
| `InputListboxSlots` | Slots type | Slots type describing the slots of `InputListbox`. | `export declare type InputListboxSlots = { … }` |
| `InputListboxState` | State type | State used in rendering InputListbox | `export declare type InputListboxState = ComponentState<InputListboxSlots> & OptionCollectionState & SelectionState & Required<Pick<InputListboxProps, 'activeDe…` |
| `optionClassNames` | Style / class names | Style / class names for `option`. | `export declare const optionClassNames: SlotClassNames<OptionSlots>;` |
| `OptionOnSelectData` | Type | Data for the onOptionSelect callback. `optionValue` and `optionText` will be undefined if multiple options are modified at once. | `export declare type OptionOnSelectData = { … }` |
| `OptionProps` | Props type | Option Props | `export declare type OptionProps = ComponentProps<OptionSlots> & DesignVersion & Pick<OptionProps_2, 'disabled' \| 'value'> & { … }` |
| `OptionSlots` | Slots type | Slots type describing the slots of `Option`. | `export declare type OptionSlots = { … }` |
| `OptionState` | State type | State used in rendering Option | `export declare type OptionState = ComponentState<OptionSlots> & Pick<OptionState_2, 'disabled' \| 'selected'> & Pick<Required<OptionProps>, 'designVersion'>;` |
| `OptionValue` | Type | Type from @fluentui-copilot/react-input-listbox. | `export declare type OptionValue = { … }` |
| `OverrideActionHandler` | Type | Type from @fluentui-copilot/react-input-listbox. | `export declare type OverrideActionHandler = (e: React_2.KeyboardEvent<HTMLSpanElement \| HTMLInputElement>, options: OverrideActionHandlerOptions) => Undefinabl…` |
| `OverrideActionHandlerOptions` | Type | Type from @fluentui-copilot/react-input-listbox. | `export declare type OverrideActionHandlerOptions = { … }` |
| `OverrideActionHandlerResult` | Type | Type from @fluentui-copilot/react-input-listbox. | `export declare type OverrideActionHandlerResult = { … }` |
| `renderInputListbox_unstable` | Export | Render the final JSX of InputListbox | `export declare const renderInputListbox_unstable: (state: InputListboxState, contextValues: InputListboxContextValues) => JSXElement;` |
| `renderOption_unstable` | Export | Render the final JSX of Option | `export declare const renderOption_unstable: (state: OptionState) => JSXElement;` |
| `SelectionEvents` | Type | Possible event types for onOptionSelect | `export declare type SelectionEvents = React.ChangeEvent<HTMLElement> \| React.KeyboardEvent<HTMLElement> \| React.MouseEvent<HTMLElement>;` |
| `useInputListbox_unstable` | React hook | Create the state required to render InputListbox. The returned state can be modified with hooks such as useInputListboxStyles_unstable, before being passed to renderInputListbox_unstable. | `export declare const useInputListbox_unstable: (props: InputListboxProps, ref: React_2.Ref<HTMLDivElement>) => InputListboxState;` |
| `useInputListboxContext` | React hook | React hook exported by @fluentui-copilot/react-input-listbox. | `export declare const useInputListboxContext: <T>(selector: ContextSelector<InputListboxContextValue, T>) => T;` |
| `useInputListboxContextValues` | React hook | React hook exported by @fluentui-copilot/react-input-listbox. | `export declare function useInputListboxContextValues(state: InputListboxState): InputListboxContextValues;` |
| `UseInputListboxFunctionality` | Type | Type from @fluentui-copilot/react-input-listbox. | `export declare type UseInputListboxFunctionality<TriggerElementType extends HTMLElement> = { … }` |
| `useInputListboxFunctionality` | React hook | React hook exported by @fluentui-copilot/react-input-listbox. | `export declare function useInputListboxFunctionality<TriggerElementType extends HTMLElement = HTMLSpanElement>(params: UseInputListboxFunctionalityParams): Use…` |
| `UseInputListboxFunctionalityParams` | Type | Type from @fluentui-copilot/react-input-listbox. | `export declare type UseInputListboxFunctionalityParams = SelectionProps & { … }` |
| `useInputListboxOptionStyles_unstable` | React hook | Apply styling to the Option slots based on the state | `export declare const useInputListboxOptionStyles_unstable: (state: OptionState) => OptionState;` |
| `useInputListboxStyles_unstable` | React hook | Apply styling to the InputListbox slots based on the state | `export declare const useInputListboxStyles_unstable: (state: InputListboxState) => InputListboxState;` |
| `useListboxPositioning` | React hook | React hook exported by @fluentui-copilot/react-input-listbox. | `export declare function useListboxPositioning<ContainerElementType, ListboxElementType>(props: { … }` |
| `useOption_unstable` | React hook | Create the state required to render Option. The returned state can be modified with hooks such as useOptionStyles_unstable, before being passed to renderOption_unstable. | `export declare const useOption_unstable: (props: OptionProps, ref: React_2.Ref<HTMLDivElement>) => OptionState;` |

## Field details

#### `ActiveOptionChangeData` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `previousOption` | OptionValue \| null \| undefined | No |  |  |
| `nextOption` | OptionValue \| null \| undefined | No |  |  |

#### `InputListboxActionData` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isInSelectionMode` | boolean | No |  |  |

#### `InputListboxContextValue` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `onActiveDescendantChange` | (e: ActiveDescendantChangeEvent) => void | Yes |  |  |

#### `InputListboxContextValues` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `listbox` | InputListboxContextValue | No |  |  |
| `activeDescendant` | ActiveDescendantContextValue | No |  |  |

#### `InputListboxProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `activeDescendantController` | ActiveDescendantImperativeRef | No |  |  |
| `selectionState` | SelectionState | No |  |  |
| `optionCollectionState` | OptionCollectionState | No |  |  |
| `onActiveOptionChange` | EventHandler<ActiveOptionChangeData> | Yes |  |  |

#### `InputListboxSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'div'> | No |  |  |

#### `InputListboxState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `rootRole` | React_2.AriaRole | No |  |  |
| `onActiveDescendantChange` | (event: ActiveDescendantChangeEvent) => void | Yes |  |  |

#### `OptionOnSelectData` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `optionValue` | string \| undefined | No |  |  |
| `optionText` | string \| undefined | No |  |  |
| `selectedOptions` | string[] | No |  |  |

#### `OptionProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `onOptionSelect` | (event: SelectionEvents) => void | Yes |  |  |
| `text` | string | No |  | The string value of the PromptOption's display text when the PromptOption's children are not a string. This is used as the PromptInput button's or PromptInput input's value when the option is selected, and as the comparison for type-to-find keyboard functionality. |
| `children` | React.ReactNode | Yes |  |  |

#### `OptionSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |

#### `OptionValue` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `disabled` | boolean | Yes |  | The disabled state of the option. |
| `id` | string | No |  | The `id` attribute of the option. |
| `text` | string | No |  | The `text` string for the option. |
| `value` | string | No |  | The value string of the option. |
| `onOptionSelect` | (ev: SelectionEvents) => void | Yes |  |  |

#### `OverrideActionHandlerOptions` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isInSelectionMode` | boolean | No |  | The current state of isInSelectionMode. Note: this is not the state that was determined by the default action handler. |
| `activeOption` | OptionValue | Yes |  |  |
| `action` | InputListboxAction | No |  | The action that was determined by the default action handler. |
| `activeDescendantController` | ActiveDescendantImperativeRef | No |  |  |

#### `OverrideActionHandlerResult` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `action` | InputListboxAction | No |  |  |
| `isInSelectionMode` | boolean | No |  |  |

#### `UseInputListboxFunctionality` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `triggerProps` | { ref: React_2.MutableRefObject<TriggerElementType \| null>; isInSelectionMode: boolean; } & Required<Pick<React_2.HTMLAttributes<TriggerElementType>, 'onBlur' \| 'onKeyDown'>> | No |  | Props to be spread in the input, these props are needed for the keyboard behavior to work correctly. |
| `inputListboxProps` | { ref: React_2.Ref<HTMLDivElement>; selectionState: SelectionState; optionCollectionState: OptionCollectionState; activeDescendantController: ActiveDescendantImperativeRef; } | No |  | Props to spread on InputListbox |

#### `UseInputListboxFunctionalityParams` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `overrideActionHandler` | OverrideActionHandler | Yes |  |  |
| `onSelectionModeChange` | (isInSelectionMode: boolean) => void | Yes |  | Callback to call when the selection mode (selecting an action vs typing) changes. |

#### `useListboxPositioning` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `fluid` | boolean | No |  |  |
| `positioning` | PositioningShorthand \| undefined | No |  |  |


## Additional documented internals

_JSDoc comments found in the file that aren't attached to an exported member above — non-exported helper types, union-member fields, overload branches, etc._

| Line | Declares | Description |
| --- | --- | --- |
| 87 | `getCount: () => number;` | The total number of options in the collection. |
| 89 | `getOptionById(id: string): OptionValue \| undefined;` | Returns the option data by key. |
| 91 | `getOptionsMatchingValue(matcher: (value: string) => boolean): OptionValue[];` | Returns an array of options filtered by a value matching function against the option's value string. |
| 93 | `options: OptionValue[];` | The unordered option data. |
| 95 | `registerOption: (option: OptionValue, element: HTMLElement) => () => void;` | A function that child options call to register their values. Returns a function to unregister the option. |
| 190 | `defaultSelectedOptions?: string[];` | For an uncontrolled component, sets the initial selection. If this is set, the `defaultValue` prop MUST also be set. |
| 195 | `onOptionSelect?: (event: SelectionEvents, data: OptionOnSelectData) => void;` | Callback when an option is selected |
| 197 | `selectedOptions?: string[];` | An array of selected option keys. Use this with `onOptionSelect` to directly control the selected option(s) If this is set, the `value` prop MUST also be controlled. |
| 205 | `declare type SelectionState =` | Values returned by the useSelection hook |
