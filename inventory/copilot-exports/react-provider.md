# @fluentui-copilot/react-provider `v0.12.7`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-provider/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `CopilotMode` | Type | Type from @fluentui-copilot/react-provider. | `export declare type CopilotMode = { … }` |
| `CopilotProvider` | React component | React component exported by @fluentui-copilot/react-provider. | `export declare const CopilotProvider: ForwardRefComponent<CopilotProviderProps>;` |
| `copilotProviderClassNames` | Style / class names | Style / class names for `copilotProvider`. | `export declare const copilotProviderClassNames: SlotClassNames<CopilotProviderSlots>;` |
| `CopilotProviderContextValues` | Type | Type from @fluentui-copilot/react-provider. | `export declare type CopilotProviderContextValues = Omit<FluentProviderContextValues, 'customStyleHooks_unstable'> & { … }` |
| `CopilotProviderCustomStyleHooks` | Type | Type from @fluentui-copilot/react-provider. | `export declare type CopilotProviderCustomStyleHooks = CustomStyleHooksContextValue;` |
| `CopilotProviderProps` | Props type | Props type for the `CopilotProvider` component. | `export declare type CopilotProviderProps = ComponentProps<CopilotProviderSlots> & Omit<FluentProviderProps, keyof CopilotProviderSlots \| 'theme' \| 'customStyle…` |
| `CopilotProviderSlots` | Slots type | Slots type describing the slots of `CopilotProvider`. | `export declare type CopilotProviderSlots = FluentProviderSlots & {};` |
| `CopilotProviderState` | State type | State type for the internal state of `CopilotProvider`. | `export declare type CopilotProviderState = ComponentState<CopilotProviderSlots> & Omit<FluentProviderState, keyof CopilotProviderSlots> & Required<Pick<Copilot…` |
| `CustomStyleHooksContextValue` | Type | Type from @fluentui-copilot/react-provider. | `export declare type CustomStyleHooksContextValue = Partial<FluentProviderCustomStyleHooks> & Partial< { … }` |
| `DesignVersion` | Type | Type from @fluentui-copilot/react-provider. | `export declare type DesignVersion = { … }` |
| `DesignVersionContext` | Export | Export from @fluentui-copilot/react-provider. | `export declare const DesignVersionContext: Context<DesignVersion>;` |
| `DesignVersionProvider` | Export | Export from @fluentui-copilot/react-provider. | `export declare const DesignVersionProvider: Provider<DesignVersion> & FC<ProviderProps<DesignVersion>>;` |
| `renderCopilotProvider_unstable` | Export | Export from @fluentui-copilot/react-provider. | `export declare const renderCopilotProvider_unstable: (state: CopilotProviderState, contextValues: CopilotProviderContextValues) => JSXElement;` |
| `useCopilotMode` | React hook | A hook that returns default mode always. If defaultMode is not provided, it will return the mode from the context, or 'canvas' if there is no context. | `export declare const useCopilotMode: (defaultMode?: 'canvas' \| 'sidecar') => NonNullable<CopilotMode['mode']>;` |
| `useCopilotProvider_unstable` | React hook | React hook exported by @fluentui-copilot/react-provider. | `export declare const useCopilotProvider_unstable: (props: CopilotProviderProps, ref: React_2.Ref<HTMLDivElement>) => CopilotProviderState;` |
| `useCopilotProviderContextValues_unstable` | React hook | React hook exported by @fluentui-copilot/react-provider. | `export declare function useCopilotProviderContextValues_unstable(state: CopilotProviderState): CopilotProviderContextValues;` |
| `useCopilotProviderStyles_unstable` | React hook | Applies style classnames to slots | `export declare const useCopilotProviderStyles_unstable: (state: CopilotProviderState) => CopilotProviderState;` |
| `useCustomStyleHook` | React hook | Gets a custom style hook | `export declare const useCustomStyleHook: (hook: keyof CustomStyleHooksContextValue) => CustomStyleHook;` |
| `useDesignModeContext_unstable` | React hook | React hook exported by @fluentui-copilot/react-provider. | `export declare const useDesignModeContext_unstable: <T>(selector: ContextSelector<DesignVersion, T>) => T;` |
| `useDesignVersion` | React hook | React hook exported by @fluentui-copilot/react-provider. | `export declare const useDesignVersion: (defaultVersion?: DesignVersion['designVersion']) => NonNullable<DesignVersion['designVersion']>;` |

## Field details

#### `CopilotMode` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `mode` | 'canvas' \| 'sidecar' | Yes |  |  |

#### `CopilotProviderContextValues` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `announce` | AnnounceContextValue | No |  |  |
| `copilotMode` | CopilotMode | No |  |  |
| `customStyleHooks_unstable` | CopilotProviderCustomStyleHooks | No |  |  |
| `designVersion` | DesignVersion | No |  |  |

#### `CopilotProviderProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `theme` | PartialTheme & Partial<CopilotThemeExtension> | Yes |  |  |
| `themeExtension` | Partial<CopilotThemeExtension> | Yes |  | Optional theme overrides for default Copilot theme. Will override any instance of the same key in the `theme` prop. |
| `customStyleHooks` | CopilotProviderCustomStyleHooks | Yes |  | Sets the hooks for custom styling components. |
| `announce` | AnnounceFn | Yes |  | Override the default implementation of the screen reader live region announcements used by copilot controls. |

#### `CopilotProviderState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `customStyleHooks_unstable` | CopilotProviderProps['customStyleHooks'] | No |  |  |

#### `CustomStyleHooksContextValue` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `useAttachmentListStyles` | CustomStyleHook | No |  |  |
| `useAttachmentMenuItemStyles` | CustomStyleHook | No |  |  |
| `useAttachmentMenuListStyles` | CustomStyleHook | No |  |  |
| `useAttachmentMenuPopoverStyles` | CustomStyleHook | No |  |  |
| `useAttachmentOverflowMenuButtonStyles` | CustomStyleHook | No |  |  |
| `useAttachmentStyles` | CustomStyleHook | No |  |  |
| `useChatInputStyles` | CustomStyleHook | No |  |  |
| `useEntityCardGridActionCellStyles` | CustomStyleHook | No |  |  |
| `useEntityCardGridRowStyles` | CustomStyleHook | No |  |  |
| `useEntityCardGridStyles` | CustomStyleHook | No |  |  |
| `useEntityCardStyles` | CustomStyleHook | No |  |  |
| `useEntityCardListStyles` | CustomStyleHook | No |  |  |
| `useEntityDialogCardStyles` | CustomStyleHook | No |  |  |
| `useEntityTitleStyles` | CustomStyleHook | No |  |  |
| `useExpandButtonStyles` | CustomStyleHook | No |  |  |
| `useFeedbackButtonsStyles` | CustomStyleHook | No |  |  |
| `useInsightsStyles` | CustomStyleHook | No |  |  |
| `useInsightsButtonStyles` | CustomStyleHook | No |  |  |
| `useLatencyCancelStyles` | CustomStyleHook | No |  |  |
| `useOutputCardStyles` | CustomStyleHook | No |  |  |
| `usePromptStarterStyles` | CustomStyleHook | No |  |  |
| `useCitationStyles` | CustomStyleHook | No |  |  |
| `useReasonMarkerStyles` | CustomStyleHook | No |  |  |
| `useReferenceStyles` | CustomStyleHook | No |  |  |
| `useReferenceGroupStyles` | CustomStyleHook | No |  |  |
| `useReferenceListStyles` | CustomStyleHook | No |  |  |
| `useSuggestionListStyles` | CustomStyleHook | No |  |  |
| `useSuggestionStyles` | CustomStyleHook | No |  |  |
| `useTextareaStyles` | CustomStyleHook | No |  |  |
| `useUserMessageStyles` | CustomStyleHook | No |  |  |
| `useInputListboxStyles_unstable` | CustomStyleHook | No |  |  |
| `useInputListboxOptionStyles_unstable` | CustomStyleHook | No |  |  |

#### `DesignVersion` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `designVersion` | 'current' \| 'previous' \| 'next' | Yes |  |  |
