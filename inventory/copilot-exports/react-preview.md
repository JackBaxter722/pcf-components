# @fluentui-copilot/react-preview `v0.8.7`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-preview/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `Preview` | Export | Export from @fluentui-copilot/react-preview. | `export declare const Preview: React_2.FC<PreviewProps>;` |
| `PreviewContent` | React component | React component exported by @fluentui-copilot/react-preview. | `export declare const PreviewContent: ForwardRefComponent<PreviewContentProps>;` |
| `previewContentClassNames` | Style / class names | Style / class names for `previewContent`. | `export declare const previewContentClassNames: SlotClassNames<PreviewContentSlots>;` |
| `PreviewContentProps` | Props type | PreviewContent Props | `export declare type PreviewContentProps = ComponentProps<PreviewContentSlots>;` |
| `PreviewContentSlots` | Slots type | Slots type describing the slots of `PreviewContent`. | `export declare type PreviewContentSlots = { … }` |
| `PreviewContentState` | State type | State used in rendering PreviewContent | `export declare type PreviewContentState = ComponentState<PreviewContentSlots>;` |
| `PreviewContext` | Export | Export from @fluentui-copilot/react-preview. | `export declare const PreviewContext: Context<PreviewContextValue>;` |
| `PreviewContextProvider` | Export | Export from @fluentui-copilot/react-preview. | `export declare const PreviewContextProvider: Provider<PreviewContextValue> & FC<ProviderProps<PreviewContextValue>>;` |
| `PreviewContextValue` | Type | Type from @fluentui-copilot/react-preview. | `export declare type PreviewContextValue = PopoverContextValue & Pick<PreviewState, 'isPreviewLocked'>;` |
| `PreviewHeader` | React component | React component exported by @fluentui-copilot/react-preview. | `export declare const PreviewHeader: ForwardRefComponent<PreviewHeaderProps>;` |
| `previewHeaderClassNames` | Style / class names | Style / class names for `previewHeader`. | `export declare const previewHeaderClassNames: SlotClassNames<PreviewHeaderSlots>;` |
| `PreviewHeaderProps` | Props type | PreviewHeader Props | `export declare type PreviewHeaderProps = ComponentProps<Partial<PreviewHeaderSlots>>;` |
| `PreviewHeaderSlots` | Slots type | Slots type describing the slots of `PreviewHeader`. | `export declare type PreviewHeaderSlots = { … }` |
| `PreviewHeaderState` | State type | State used in rendering PreviewHeader | `export declare type PreviewHeaderState = ComponentState<PreviewHeaderSlots>;` |
| `PreviewMetadata` | React component | React component exported by @fluentui-copilot/react-preview. | `export declare const PreviewMetadata: ForwardRefComponent<PreviewMetadataProps>;` |
| `previewMetadataClassNames` | Style / class names | Style / class names for `previewMetadata`. | `export declare const previewMetadataClassNames: SlotClassNames<PreviewMetadataSlots>;` |
| `PreviewMetadataProps` | Props type | PreviewMetadata Props | `export declare type PreviewMetadataProps = ComponentProps<Partial<PreviewMetadataSlots>>;` |
| `PreviewMetadataSlots` | Slots type | Slots type describing the slots of `PreviewMetadata`. | `export declare type PreviewMetadataSlots = { … }` |
| `PreviewMetadataState` | State type | State used in rendering PreviewMetadata | `export declare type PreviewMetadataState = ComponentState<PreviewMetadataSlots>;` |
| `PreviewProps` | Props type | Preview Props | `export declare type PreviewProps = Omit<PopoverProps, 'mouseLeaveDelay' \| 'openOnHover'> & { … }` |
| `PreviewState` | State type | State used in rendering Preview | `export declare type PreviewState = PopoverState & { … }` |
| `PreviewSurface` | React component | React component exported by @fluentui-copilot/react-preview. | `export declare const PreviewSurface: ForwardRefComponent<PreviewSurfaceProps>;` |
| `previewSurfaceClassNames` | Style / class names | Style / class names for `previewSurface`. | `export declare const previewSurfaceClassNames: SlotClassNames<PreviewSurfaceSlots>;` |
| `PreviewSurfaceProps` | Props type | PreviewSurface Props | `export declare type PreviewSurfaceProps = ComponentProps<PreviewSurfaceSlots> & PopoverSurfaceProps & DesignVersion & {};` |
| `PreviewSurfaceSlots` | Slots type | Slots type describing the slots of `PreviewSurface`. | `export declare type PreviewSurfaceSlots = PopoverSurfaceSlots & {};` |
| `PreviewSurfaceState` | State type | State used in rendering PreviewSurface | `export declare type PreviewSurfaceState = ComponentState<PreviewSurfaceSlots> & PopoverSurfaceState & Pick<Required<PreviewSurfaceProps>, 'designVersion'> & {};` |
| `PreviewTrigger` | Export | Export from @fluentui-copilot/react-preview. | `export declare const PreviewTrigger: React_2.FC<PreviewTriggerProps>;` |
| `PreviewTriggerProps` | Props type | PreviewTrigger Props | `export declare type PreviewTriggerProps = PopoverTriggerProps & {};` |
| `PreviewTriggerState` | State type | State used in rendering PreviewTrigger | `export declare type PreviewTriggerState = PopoverTriggerState & {};` |
| `renderPreview_unstable` | Export | Render the final JSX of Preview | `export declare const renderPreview_unstable: (state: PreviewState) => JSXElement;` |
| `renderPreviewContent_unstable` | Export | Render the final JSX of PreviewContent | `export declare const renderPreviewContent_unstable: (state: PreviewContentState) => JSXElement;` |
| `renderPreviewHeader_unstable` | Export | Render the final JSX of PreviewHeader | `export declare const renderPreviewHeader_unstable: (state: PreviewHeaderState) => JSXElement;` |
| `renderPreviewMetadata_unstable` | Export | Render the final JSX of PreviewMetadata | `export declare const renderPreviewMetadata_unstable: (state: PreviewMetadataState) => JSXElement;` |
| `renderPreviewSurface_unstable` | Export | Render the final JSX of PreviewSurface | `export declare const renderPreviewSurface_unstable: (state: PreviewSurfaceState) => JSXElement;` |
| `renderPreviewTrigger_unstable` | Export | Render the final JSX of PreviewTrigger | `export declare const renderPreviewTrigger_unstable: (state: PreviewTriggerState) => JSXElement \| null;` |
| `usePreview_unstable` | React hook | Create the state required to render Preview. The returned state can be modified with hooks such as usePreviewStyles_unstable, before being passed to renderPreview_unstable. | `export declare const usePreview_unstable: (props: PreviewProps) => PreviewState;` |
| `usePreviewContent_unstable` | React hook | Create the state required to render PreviewContent. The returned state can be modified with hooks such as usePreviewContentStyles_unstable, before being passed to renderPreviewContent_unstable. | `export declare const usePreviewContent_unstable: (props: PreviewContentProps, ref: React_2.Ref<HTMLDivElement>) => PreviewContentState;` |
| `usePreviewContentStyles_unstable` | React hook | Apply styling to the PreviewContent slots based on the state | `export declare const usePreviewContentStyles_unstable: (state: PreviewContentState) => PreviewContentState;` |
| `usePreviewContext_unstable` | React hook | React hook exported by @fluentui-copilot/react-preview. | `export declare const usePreviewContext_unstable: <T>(selector: ContextSelector<PreviewContextValue, T>) => T;` |
| `usePreviewHeader_unstable` | React hook | Create the state required to render PreviewHeader. The returned state can be modified with hooks such as usePreviewHeaderStyles_unstable, before being passed to renderPreviewHeader_unstable. | `export declare const usePreviewHeader_unstable: (props: PreviewHeaderProps, ref: React_2.Ref<HTMLDivElement>) => PreviewHeaderState;` |
| `usePreviewHeaderStyles_unstable` | React hook | Apply styling to the PreviewHeader slots based on the state | `export declare const usePreviewHeaderStyles_unstable: (state: PreviewHeaderState) => PreviewHeaderState;` |
| `usePreviewMetadata_unstable` | React hook | Create the state required to render PreviewMetadata. The returned state can be modified with hooks such as usePreviewMetadataStyles_unstable, before being passed to renderPreviewMetadata_unstable. | `export declare const usePreviewMetadata_unstable: (props: PreviewMetadataProps, ref: React_2.Ref<HTMLDivElement>) => PreviewMetadataState;` |
| `usePreviewMetadataStyles_unstable` | React hook | Apply styling to the PreviewMetadata slots based on the state | `export declare const usePreviewMetadataStyles_unstable: (state: PreviewMetadataState) => PreviewMetadataState;` |
| `usePreviewSurface_unstable` | React hook | Create the state required to render PreviewSurface. The returned state can be modified with hooks such as usePreviewSurfaceStyles_unstable, before being passed to renderPreviewSurface_unstable. | `export declare const usePreviewSurface_unstable: (props: PreviewSurfaceProps, ref: React_2.Ref<HTMLDivElement>) => PreviewSurfaceState;` |
| `usePreviewSurfaceStyles_unstable` | React hook | Apply styling to the PreviewSurface slots based on the state | `export declare const usePreviewSurfaceStyles_unstable: (state: PreviewSurfaceState) => PreviewSurfaceState;` |
| `usePreviewTrigger_unstable` | React hook | Create the state required to render PreviewTrigger. The returned state can be modified with hooks such as usePreviewTriggerStyles_unstable, before being passed to renderPreviewTrigger_unstable. | `export declare const usePreviewTrigger_unstable: (props: PreviewTriggerProps) => PreviewTriggerState;` |

## Field details

#### `PreviewContentSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |

#### `PreviewHeaderSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'div'>> | No |  |  |
| `actions` | Slot<'div'> | No |  | Actions slot. |
| `citation` | Slot<'span'> | No |  | Citation slot. Displays a `Citation`. Set to `null` to hide the citation. |
| `label` | NonNullable<Slot<'span'>> | No |  | Label slot. Primary description of the preview. |
| `media` | Slot<'div'> | No |  | Media slot. Used to display Avatars, Icons, etc. |

#### `PreviewMetadataSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'div'> | No |  |  |
| `icon` | Slot<'span'> | No |  | Icon slot in the metadata displayed after all text. |
| `primaryText` | Slot<'span'> | No |  | First text displayed in the metadata. |
| `secondaryText` | Slot<'span'> | No |  | Second text displayed in the metadata. |
| `tertiaryText` | Slot<'span'> | No |  | Third text displayed in the metadata. |

#### `PreviewProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `hideDelay` | number | Yes | `250` | Sets the delay in milliseconds for closing the Preview on mouse leaving its trigger or popover surface when it was opened by hover. |
| `showDelay` | number | Yes | `250` | Sets the delay in milliseconds for opening the Preview on hovering its trigger. |

#### `PreviewState` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `isPreviewLocked` | boolean | No |  | Whether the Preview was opened by click or keyboard and is therefore locked until intentional interaction to close it. |
