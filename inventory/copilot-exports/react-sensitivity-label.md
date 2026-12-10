# @fluentui-copilot/react-sensitivity-label `v0.8.7`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-sensitivity-label/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `renderSensitivityIcon_unstable` | Export | Render the final JSX of SensitivityIcon | `export declare const renderSensitivityIcon_unstable: (state: SensitivityIconState) => JSXElement;` |
| `renderSensitivityLabel_unstable` | Export | Render the final JSX of SensitivityLabel | `export declare const renderSensitivityLabel_unstable: (state: SensitivityLabelState) => JSXElement;` |
| `renderSensitivityTooltip_unstable` | Export | Render the final JSX of SensitivityTooltip | `export declare const renderSensitivityTooltip_unstable: (state: SensitivityTooltipState) => JSXElement;` |
| `SensitivityIcon` | React component | React component exported by @fluentui-copilot/react-sensitivity-label. | `export declare const SensitivityIcon: ForwardRefComponent<SensitivityIconProps>;` |
| `sensitivityIconClassNames` | Style / class names | Style / class names for `sensitivityIcon`. | `export declare const sensitivityIconClassNames: SlotClassNames<SensitivityIconSlots>;` |
| `SensitivityIconProps` | Props type | SensitivityIcon Props | `export declare type SensitivityIconProps = ComponentProps<SensitivityIconSlots> & { … }` |
| `SensitivityIconSlots` | Slots type | Slots type describing the slots of `SensitivityIcon`. | `export declare type SensitivityIconSlots = { … }` |
| `SensitivityIconState` | State type | State used in rendering SensitivityIcon | `export declare type SensitivityIconState = ComponentState<SensitivityIconSlots>;` |
| `SensitivityLabel` | React component | React component exported by @fluentui-copilot/react-sensitivity-label. | `export declare const SensitivityLabel: ForwardRefComponent<SensitivityLabelProps>;` |
| `sensitivityLabelClassNames` | Style / class names | Style / class names for `sensitivityLabel`. | `export declare const sensitivityLabelClassNames: SlotClassNames<SensitivityLabelSlots>;` |
| `SensitivityLabelProps` | Props type | SensitivityLabel Props | `export declare type SensitivityLabelProps = ComponentProps<SensitivityLabelSlots> & DesignVersion & { … }` |
| `SensitivityLabelSlots` | Slots type | Slots type describing the slots of `SensitivityLabel`. | `export declare type SensitivityLabelSlots = { … }` |
| `SensitivityLabelState` | State type | State used in rendering SensitivityLabel | `export declare type SensitivityLabelState = ComponentState<SensitivityLabelSlots> & Pick<Required<SensitivityLabelProps>, 'designVersion'> & {};` |
| `SensitivityTooltip` | React component | React component exported by @fluentui-copilot/react-sensitivity-label. | `export declare const SensitivityTooltip: ForwardRefComponent<SensitivityTooltipProps>;` |
| `sensitivityTooltipClassNames` | Style / class names | Style / class names for `sensitivityTooltip`. | `export declare const sensitivityTooltipClassNames: SlotClassNames<SensitivityTooltipSlots>;` |
| `SensitivityTooltipProps` | Props type | SensitivityTooltip Props | `export declare type SensitivityTooltipProps = ComponentProps<SensitivityTooltipSlots> & { … }` |
| `SensitivityTooltipSlots` | Slots type | Slots type describing the slots of `SensitivityTooltip`. | `export declare type SensitivityTooltipSlots = { … }` |
| `SensitivityTooltipState` | State type | State used in rendering SensitivityTooltip | `export declare type SensitivityTooltipState = ComponentState<SensitivityTooltipSlots> & Required<Pick<SensitivityTooltipProps, 'positioning' \| 'withBackplate' …` |
| `useSensitivityIcon_unstable` | React hook | Create the state required to render SensitivityIcon. The returned state can be modified with hooks such as useSensitivityIconStyles_unstable, before being passed to renderSensitivityIcon_unstable. | `export declare const useSensitivityIcon_unstable: (props: SensitivityIconProps, ref: React_2.Ref<HTMLElement>) => SensitivityIconState;` |
| `useSensitivityIconStyles_unstable` | React hook | Apply styling to the SensitivityIcon slots based on the state | `export declare const useSensitivityIconStyles_unstable: (state: SensitivityIconState) => SensitivityIconState;` |
| `useSensitivityLabel_unstable` | React hook | Create the state required to render SensitivityLabel. The returned state can be modified with hooks such as useSensitivityLabelStyles_unstable, before being passed to renderSensitivityLabel_unstable. | `export declare const useSensitivityLabel_unstable: (props: SensitivityLabelProps, ref: React.Ref<HTMLElement>) => SensitivityLabelState;` |
| `useSensitivityLabelStyles_unstable` | React hook | Apply styling to the SensitivityLabel slots based on the state | `export declare const useSensitivityLabelStyles_unstable: (state: SensitivityLabelState) => SensitivityLabelState;` |
| `useSensitivityTooltip_unstable` | React hook | Create the state required to render SensitivityTooltip. The returned state can be modified with hooks such as useSensitivityTooltipStyles_unstable, before being passed to renderSensitivityTooltip_unstable. | `export declare const useSensitivityTooltip_unstable: (props: SensitivityTooltipProps, ref: React_2.Ref<HTMLElement>) => SensitivityTooltipState;` |
| `useSensitivityTooltipStyles_unstable` | React hook | Apply styling to the SensitivityTooltip slots based on the state | `export declare const useSensitivityTooltipStyles_unstable: (state: SensitivityTooltipState) => SensitivityTooltipState;` |

## Field details

#### `SensitivityIconProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `fillColor` | string | Yes |  |  |
| `withLock` | boolean | Yes |  |  |

#### `SensitivityIconSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | NonNullable<Slot<'span'>> | No |  |  |
| `foregroundIcon` | Slot<'span'> | Yes |  |  |
| `backgroundIcon` | Slot<'span'> | Yes |  |  |

#### `SensitivityLabelProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `description` | string | No |  |  |

#### `SensitivityLabelSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'span'> | No |  |  |
| `label` | Slot<'span'> | Yes |  |  |
| `tooltip` | Slot<typeof SensitivityTooltip> | Yes |  |  |

#### `SensitivityTooltipProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `positioning` | PositioningShorthand | Yes |  |  |
| `withBackplate` | boolean | Yes |  | Prop to display a backplate behind the tooltip |
| `withArrow` | boolean | Yes |  | Prop to display an arrow on the tooltip |

#### `SensitivityTooltipSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `root` | Slot<'span'> | No |  |  |
| `heading` | Slot<'span'> | Yes |  |  |
| `message` | Slot<'span'> | Yes |  |  |
| `previewSurface` | Slot<typeof PreviewSurface> | Yes |  |  |
| `trigger` | Slot<'span'> | Yes |  |  |
