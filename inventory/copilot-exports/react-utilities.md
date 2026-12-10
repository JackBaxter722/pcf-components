# @fluentui-copilot/react-utilities `v0.0.12`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-utilities/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `mergePresenceSlots` | Slots type | Merges the presence slot with the intended default presence component and params. | `export declare function mergePresenceSlots<BaseMotionParams extends SerializableObject = {}, EnhancedMotionParams extends SerializableObject = {}>(inputSlot: P…` |
| `useDebounce` | React hook | React hook exported by @fluentui-copilot/react-utilities. | `export declare const useDebounce: (fn: (...args: any[]) => void, duration: number) => (...args: unknown[]) => void;` |
| `UseIsComposing` | Type | Type from @fluentui-copilot/react-utilities. | `export declare type UseIsComposing = () => { … }` |
| `useIsComposing` | React hook | React hook exported by @fluentui-copilot/react-utilities. | `export declare const useIsComposing: UseIsComposing;` |
| `useOverflowMaxVisibleItems` | React hook | A hook that takes in React children and a number of maximum items that should be visible and applies a class name with overflow styling to all children that exceed this limit. | `export declare const useOverflowMaxVisibleItems: (options: UseOverflowMaxVisibleItemsOptions) => (React_2.ReactElement \| number \| string \| Iterable<React_2.Rea…` |
| `UseOverflowMaxVisibleItemsOptions` | Type | Type from @fluentui-copilot/react-utilities. | `export declare type UseOverflowMaxVisibleItemsOptions = React_2.PropsWithChildren< { … }` |
| `useRegisterCustomEventListener` | React hook | Hook to register a custom event listener on an element. | `export declare function useRegisterCustomEventListener<ElementType extends HTMLElement = HTMLElement, EventType = CustomEvent>(listenerType: string, callback: …` |

## Field details

#### `UseIsComposing` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `onCompositionStart` | React_2.CompositionEventHandler | No |  |  |
| `onCompositionEnd` | React_2.CompositionEventHandler | No |  |  |
| `isComposing` | React_2.RefObject<boolean \| null> | No |  |  |

#### `UseOverflowMaxVisibleItemsOptions` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `additionalCondition` | boolean | Yes |  | Additional condition to check for, other than if current item exceeds the number of maximum visible items, to apply the class name. |
| `maxVisibleItems` | number | Yes |  | The maximum number of items that should be visible. |
| `minVisibleItems` | number | Yes |  | The minimum number of items before overflowing. |
| `overflowClassName` | string | Yes |  | Class name containing overflow styles to be applied to overflowing children. |
