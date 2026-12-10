# @fluentui-copilot/react-capability-picker `v0.1.1`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-capability-picker/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `CapabilityPickerMenuButton` | React component | React component exported by @fluentui-copilot/react-capability-picker. | `export declare const CapabilityPickerMenuButton: ForwardRefComponent<CapabilityPickerMenuButtonProps>;` |
| `capabilityPickerMenuButtonClassNames` | Style / class names | Style / class names for `capabilityPickerMenuButton`. | `export declare const capabilityPickerMenuButtonClassNames: SlotClassNames<CapabilityPickerMenuButtonSlots>;` |
| `CapabilityPickerMenuButtonProps` | Props type | CapabilityPickerMenuButton Props | `export declare type CapabilityPickerMenuButtonProps = Omit<ComponentProps<Partial<CapabilityPickerMenuButtonSlots>>, 'content'> & Pick<Partial<CapabilityPicker…` |
| `CapabilityPickerMenuButtonSlots` | Slots type | Slots type describing the slots of `CapabilityPickerMenuButton`. | `export declare type CapabilityPickerMenuButtonSlots = MenuButtonSlots & { … }` |
| `CapabilityPickerMenuButtonState` | State type | State used in rendering CapabilityPickerMenuButton | `export declare type CapabilityPickerMenuButtonState = ComponentState<CapabilityPickerMenuButtonSlots> & Omit<MenuButtonState, keyof CapabilityPickerMenuButtonS…` |
| `CapabilityPickerMenuItem` | React component | React component exported by @fluentui-copilot/react-capability-picker. | `export declare const CapabilityPickerMenuItem: ForwardRefComponent<CapabilityPickerMenuItemProps>;` |
| `capabilityPickerMenuItemClassNames` | Style / class names | Style / class names for `capabilityPickerMenuItem`. | `export declare const capabilityPickerMenuItemClassNames: SlotClassNames<CapabilityPickerMenuItemSlots>;` |
| `CapabilityPickerMenuItemProps` | Props type | CapabilityPickerMenuItem Props | `export declare type CapabilityPickerMenuItemProps = ComponentProps<CapabilityPickerMenuItemSlots> & Omit<MenuItemProps, keyof MenuItemSlots>;` |
| `CapabilityPickerMenuItemRadio` | React component | React component exported by @fluentui-copilot/react-capability-picker. | `export declare const CapabilityPickerMenuItemRadio: ForwardRefComponent<CapabilityPickerMenuItemRadioProps>;` |
| `capabilityPickerMenuItemRadioClassNames` | Style / class names | Style / class names for `capabilityPickerMenuItemRadio`. | `export declare const capabilityPickerMenuItemRadioClassNames: SlotClassNames<Omit<CapabilityPickerMenuItemSlots, 'submenuIndicator'>>;` |
| `CapabilityPickerMenuItemRadioProps` | Props type | CapabilityPickerMenuItemRadio Props | `export declare type CapabilityPickerMenuItemRadioProps = CapabilityPickerMenuItemProps & MenuItemSelectableProps;` |
| `CapabilityPickerMenuItemRadioState` | State type | State used in rendering CapabilityPickerMenuItemRadio | `export declare type CapabilityPickerMenuItemRadioState = CapabilityPickerMenuItemState & MenuItemSelectableState;` |
| `CapabilityPickerMenuItemSlots` | Slots type | Slots type describing the slots of `CapabilityPickerMenuItem`. | `export declare type CapabilityPickerMenuItemSlots = MenuItemSlots & { … }` |
| `CapabilityPickerMenuItemState` | State type | State used in rendering CapabilityPickerMenuItem | `export declare type CapabilityPickerMenuItemState = ComponentState<CapabilityPickerMenuItemSlots> & Omit<MenuItemState, keyof MenuItemSlots>;` |
| `renderCapabilityPickerMenuButton_unstable` | Export | Render the final JSX of CapabilityPickerMenuButton | `export declare const renderCapabilityPickerMenuButton_unstable: (state: CapabilityPickerMenuButtonState) => JSXElement;` |
| `renderCapabilityPickerMenuItem_unstable` | Export | Render the final JSX of CapabilityPickerMenuItem | `export declare const renderCapabilityPickerMenuItem_unstable: (state: CapabilityPickerMenuItemState) => JSXElement;` |
| `renderCapabilityPickerMenuItemRadio_unstable` | Export | Render the final JSX of CapabilityPickerMenuItemRadio | `export declare const renderCapabilityPickerMenuItemRadio_unstable: (state: CapabilityPickerMenuItemRadioState) => JSXElement;` |
| `useCapabilityPickerMenuButton_unstable` | React hook | Create the state required to render CapabilityPickerMenuButton. The returned state can be modified with hooks such as useCapabilityPickerMenuButtonStyles_unstable, before being passed to renderCapabilityPickerMenuButton_unstable. | `export declare const useCapabilityPickerMenuButton_unstable: (props: CapabilityPickerMenuButtonProps, ref: React_2.Ref<HTMLButtonElement \| HTMLAnchorElement>) …` |
| `useCapabilityPickerMenuButtonStyles_unstable` | React hook | Apply styling to the CapabilityPickerMenuButton slots based on the state | `export declare const useCapabilityPickerMenuButtonStyles_unstable: (state: CapabilityPickerMenuButtonState) => CapabilityPickerMenuButtonState;` |
| `useCapabilityPickerMenuItem_unstable` | React hook | Create the state required to render CapabilityPickerMenuItem. The returned state can be modified with hooks such as useCapabilityPickerMenuItemStyles_unstable, before being passed to renderCapabilityPickerMenuItem_unstable. | `export declare const useCapabilityPickerMenuItem_unstable: (props: CapabilityPickerMenuItemProps, ref: React_2.Ref<ARIAButtonElement<'div'>>) => CapabilityPick…` |
| `useCapabilityPickerMenuItemRadio_unstable` | React hook | Create the state required to render CapabilityPickerMenuItemRadio. The returned state can be modified with hooks such as useCapabilityPickerMenuItemRadioStyles_unstable, before being passed to renderCapabilityPickerMenuItemRadio_unstable. | `export declare const useCapabilityPickerMenuItemRadio_unstable: (props: CapabilityPickerMenuItemRadioProps, ref: React_2.Ref<ARIAButtonElement<'div'>>) => Capa…` |
| `useCapabilityPickerMenuItemRadioStyles_unstable` | React hook | Apply styling to the CapabilityPickerMenuItemRadio slots based on the state | `export declare const useCapabilityPickerMenuItemRadioStyles_unstable: (state: CapabilityPickerMenuItemRadioState) => CapabilityPickerMenuItemRadioState;` |
| `useCapabilityPickerMenuItemStyles_unstable` | React hook | Apply styling to the CapabilityPickerMenuItem slots based on the state | `export declare const useCapabilityPickerMenuItemStyles_unstable: (state: CapabilityPickerMenuItemState) => CapabilityPickerMenuItemState;` |

## Field details

#### `CapabilityPickerMenuButtonSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `content` | Slot<'span'> | Yes |  |  |

#### `CapabilityPickerMenuItemSlots` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `badge` | Slot<typeof Badge> | Yes |  |  |
| `primaryContentWrapper` | Slot<'span'> | Yes |  |  |
