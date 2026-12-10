# @fluentui-copilot/react-first-run-experience `v0.9.7`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-first-run-experience/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `FirstRunContent` | React component | FirstRunContent component - This component is used to add content to the FRE. | `export declare const FirstRunContent: ForwardRefComponent<FirstRunContentProps>;` |
| `firstRunContentClassNames` | Style / class names | Style / class names for `firstRunContent`. | `export declare const firstRunContentClassNames: SlotClassNames<FirstRunContentSlots>;` |
| `FirstRunContentProps` | Props type | FirstRunContent Props | `export declare type FirstRunContentProps = ComponentProps<Partial<FirstRunContentSlots>>;` |
| `FirstRunContentSlots` | Slots type | Slots type describing the slots of `FirstRunContent`. | `export declare type FirstRunContentSlots = { … }` |
| `FirstRunContentState` | State type | State used in rendering FirstRunContent | `export declare type FirstRunContentState = ComponentState<FirstRunContentSlots>;` |
| `FirstRunContext` | Export | Export from @fluentui-copilot/react-first-run-experience. | `export declare const FirstRunContext: Context<FirstRunContextValue>;` |
| `FirstRunContextValue` | Type | Type from @fluentui-copilot/react-first-run-experience. | `export declare type FirstRunContextValue = Pick<FirstRunExperienceState, 'contentCount' \| 'currentIndex' \| 'registerContent'> & { … }` |
| `FirstRunExperience` | React component | FirstRunExperience component - This is the root of the component to create the experience. | `export declare const FirstRunExperience: ForwardRefComponent<FirstRunExperienceProps>;` |
| `firstRunExperienceClassNames` | Style / class names | Style / class names for `firstRunExperience`. | `export declare const firstRunExperienceClassNames: SlotClassNames<FirstRunExperienceSlots>;` |
| `FirstRunExperienceData` | Type | Type from @fluentui-copilot/react-first-run-experience. | `export declare type FirstRunExperienceData = { … }` |
| `FirstRunExperienceProps` | Props type | FirstRunExperience Props | `export declare type FirstRunExperienceProps = Omit<ComponentProps<Partial<FirstRunExperienceSlots>>, 'content'> & Pick<Partial<FirstRunExperienceSlots>, 'conte…` |
| `FirstRunExperienceSlots` | Slots type | Slots type describing the slots of `FirstRunExperience`. | `export declare type FirstRunExperienceSlots = { … }` |
| `FirstRunExperienceState` | State type | State used in rendering FirstRunExperience | `export declare type FirstRunExperienceState = ComponentState<FirstRunExperienceSlots> & Pick<Required<FirstRunExperienceProps>, 'designVersion'> & { … }` |
| `FirstRunFooter` | React component | React component exported by @fluentui-copilot/react-first-run-experience. | `export declare const FirstRunFooter: ForwardRefComponent<FirstRunFooterProps>;` |
| `firstRunFooterClassNames` | Style / class names | Style / class names for `firstRunFooter`. | `export declare const firstRunFooterClassNames: SlotClassNames<FirstRunFooterSlots>;` |
| `FirstRunFooterProps` | Props type | FirstRunFooter Props | `export declare type FirstRunFooterProps = ComponentProps<Partial<Pick<FirstRunFooterSlots, 'root' \| 'progressIndicator'>> & Pick<FirstRunFooterSlots, 'nearCont…` |
| `FirstRunFooterSlots` | Slots type | Slots type describing the slots of `FirstRunFooter`. | `export declare type FirstRunFooterSlots = { … }` |
| `FirstRunFooterState` | State type | State used in rendering FirstRunFooter | `export declare type FirstRunFooterState = ComponentState<FirstRunFooterSlots>;` |
| `FirstRunNavigation` | Type | Type from @fluentui-copilot/react-first-run-experience. | `export declare type FirstRunNavigation = { … }` |
| `FirstRunProgressIndicator` | React component | React component exported by @fluentui-copilot/react-first-run-experience. | `export declare const FirstRunProgressIndicator: ForwardRefComponent<FirstRunProgressIndicatorProps>;` |
| `firstRunProgressIndicatorClassNames` | Style / class names | Style / class names for `firstRunProgressIndicator`. | `export declare const firstRunProgressIndicatorClassNames: SlotClassNames<FirstRunProgressIndicatorSlots>;` |
| `FirstRunProgressIndicatorProps` | Props type | FirstRunProgressIndicator Props | `export declare type FirstRunProgressIndicatorProps = Omit<ComponentProps<Partial<FirstRunProgressIndicatorSlots>>, 'children'> & { … }` |
| `FirstRunProgressIndicatorSlots` | Slots type | Slots type describing the slots of `FirstRunProgressIndicator`. | `export declare type FirstRunProgressIndicatorSlots = { … }` |
| `FirstRunProgressIndicatorState` | State type | State used in rendering FirstRunProgressIndicator | `export declare type FirstRunProgressIndicatorState = ComponentState<FirstRunProgressIndicatorSlots> & Pick<FirstRunProgressIndicatorProps, 'numberOfsteps' \| 's…` |
| `FirstRunProvider` | Export | Export from @fluentui-copilot/react-first-run-experience. | `export declare const FirstRunProvider: Provider<FirstRunContextValue> & FC<ProviderProps<FirstRunContextValue>>;` |
| `renderFirstRunContent_unstable` | Export | Render the final JSX of FirstRunContent | `export declare const renderFirstRunContent_unstable: (state: FirstRunContentState) => JSXElement;` |
| `renderFirstRunExperience_unstable` | Export | Render the final JSX of FirstRunExperience | `export declare const renderFirstRunExperience_unstable: (state: FirstRunExperienceState, contextValues: FirstRunContextValues) => JSXElement;` |
| `renderFirstRunFooter_unstable` | Export | Render the final JSX of FirstRunFooter | `export declare const renderFirstRunFooter_unstable: (state: FirstRunFooterState) => JSXElement;` |
| `renderFirstRunProgressIndicator_unstable` | Export | Render the final JSX of FirstRunProgressIndicator | `export declare const renderFirstRunProgressIndicator_unstable: (state: FirstRunProgressIndicatorState) => JSXElement;` |
| `useFirstRunContent_unstable` | React hook | Create the state required to render FirstRunContent. The returned state can be modified with hooks such as useFirstRunContentStyles_unstable, before being passed to renderFirstRunContent_unstable. | `export declare const useFirstRunContent_unstable: (props: FirstRunContentProps, ref: React_2.Ref<HTMLDivElement>) => FirstRunContentState;` |
| `useFirstRunContentStyles_unstable` | React hook | Apply styling to the FirstRunContent slots based on the state | `export declare const useFirstRunContentStyles_unstable: (state: FirstRunContentState) => FirstRunContentState;` |
| `useFirstRunContext_unstable` | React hook | React hook exported by @fluentui-copilot/react-first-run-experience. | `export declare const useFirstRunContext_unstable: <T>(selector: ContextSelector<FirstRunContextValue, T>) => T;` |
| `useFirstRunExperience_unstable` | React hook | Create the state required to render FirstRunExperience. The returned state can be modified with hooks such as useFirstRunExperienceStyles_unstable, before being passed to renderFirstRunExperience_unstable. | `export declare const useFirstRunExperience_unstable: (props: FirstRunExperienceProps, ref: React_2.Ref<HTMLDivElement>) => FirstRunExperienceState;` |
| `useFirstRunExperienceStyles_unstable` | React hook | Apply styling to the FirstRunExperience slots based on the state | `export declare const useFirstRunExperienceStyles_unstable: (state: FirstRunExperienceState) => FirstRunExperienceState;` |
| `useFirstRunFooter_unstable` | React hook | Create the state required to render FirstRunFooter. The returned state can be modified with hooks such as useFirstRunFooterStyles_unstable, before being passed to renderFirstRunFooter_unstable. | `export declare const useFirstRunFooter_unstable: (props: FirstRunFooterProps, ref: React_2.Ref<HTMLDivElement>) => FirstRunFooterState;` |
| `useFirstRunFooterStyles_unstable` | React hook | Apply styling to the FirstRunFooter slots based on the state | `export declare const useFirstRunFooterStyles_unstable: (state: FirstRunFooterState) => FirstRunFooterState;` |
| `useFirstRunNavigation` | React hook | Hook that provides the required navigation functions and read-only state for FirstRunExperience | `export declare function useFirstRunNavigation(): FirstRunNavigation;` |
| `useFirstRunProgressIndicator_unstable` | React hook | Create the state required to render FirstRunProgressIndicator. The returned state can be modified with hooks such as useFirstRunProgressIndicatorStyles_unstable, before being passed to renderFirstRunProgressIndicator_unstable. | `export declare const useFirstRunProgressIndicator_unstable: (props: FirstRunProgressIndicatorProps, ref: React_2.Ref<HTMLDivElement>) => FirstRunProgressIndica…` |
| `useFirstRunProgressIndicatorStyles_unstable` | React hook | Apply styling to the FirstRunProgressIndicator slots based on the state | `export declare const useFirstRunProgressIndicatorStyles_unstable: (state: FirstRunProgressIndicatorState) => FirstRunProgressIndicatorState;` |

## Field details

#### `FirstRunContentSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `image` | Slot<'div'> | Yes |  | Image to display. |
| `header` | Slot<'h1'> | Yes |  | Header text to display. |
| `text` | Slot<'span'> | Yes |  | General text to display. |

#### `FirstRunContextValue` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `next` | () => void | No |  | Function to navigate to the next content item. |
| `previous` | () => void | No |  | Function to navigate to the next content item. |

#### `FirstRunExperienceData` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `index` | number | No |  | Current index in the FRE state |

#### `FirstRunExperienceProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `index` | number | Yes |  | The index of the current FirstRunContent displayed, starting from 0 Note: When controlling the FRE, use `useFirstRunNavigation` to get the number of items inside the FRE to bound check the index. See controlled examle for more details. |
| `defaultIndex` | number | Yes |  | The default FirstRunContent to display |
| `onIndexChange` | (data: FirstRunExperienceData) => void | Yes |  | Callback to call when the index of the FirstRunContent displayed changes |

#### `FirstRunExperienceSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `header` | Slot<'div'> | Yes |  | Optional header slot This slot is positioned on the top right on top of the content. This is useful for a dismiss button |
| `contentWrapper` | NonNullable<Slot<'div'>> | No |  | Slot that wraps the content section, this slot is needed for the animations to work correctly |
| `content` | NonNullable<Slot<'div'>> | No |  | Content slot |
| `footer` | NonNullable<Slot<'div'>> | No |  | Footer slot This slot should be used for a progress indicator and actionable buttons such as "Next" and "Back" |

#### `FirstRunExperienceState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `currentIndex` | number | No |  | Index of the current content being displayed |
| `setCurrentIndex` | React_2.Dispatch<React_2.SetStateAction<number>> | No |  | setState action to update the current index |
| `contentCount` | number | No |  | Total number of content items |
| `registerContent` | ((contentRef: React_2.RefObject<HTMLDivElement \| null>, currentIndex: number) => void) \| undefined | No |  | Function to register a content item |

#### `FirstRunFooterSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `nearContent` | NonNullable<Slot<'div'>> | No |  |  |
| `farContent` | NonNullable<Slot<'div'>> | No |  |  |
| `progressIndicator` | Slot<FirstRunProgressIndicatorProps> | Yes |  |  |

#### `FirstRunNavigation` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `contentCount` | number | No |  | Total number of content items |
| `currentIndex` | number | No |  | Index of the current content item |
| `previous` | () => void | No |  | Function to navigate to the next content item |
| `next` | () => void | No |  | Function to navigate to the previous content item |

#### `FirstRunProgressIndicatorProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `numberOfsteps` | number | No |  |  |
| `selectedStep` | number | Yes |  |  |
| `stepClassName` | string | Yes |  |  |
| `selectedStepClassName` | string | Yes |  |  |

#### `FirstRunProgressIndicatorSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `hiddenText` | NonNullable<Slot<'span'>> | No |  |  |
