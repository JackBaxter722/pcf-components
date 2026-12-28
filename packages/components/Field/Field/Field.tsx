import * as React from "react";
import {
    Checkbox,
    Combobox,
    Dropdown,
    Field as FluentField,
    FieldProps,
    InfoLabel,
    Input,
    InputProps,
    LabelProps,
    Radio,
    RadioGroup,
    Switch,
    Textarea,
} from "@fluentui/react-components";
import { DatasetItem } from "../../../core/dataset";
import { matchesQuery, renderOptions } from "../../../core/options";
import { Store, useStore } from "../../../core/store";

export type FieldControlType = "input" | "textarea" | "checkbox" | "switch" | "dropdown" | "combobox" | "radiogroup";

// Narrower than InputProps["appearance"] (which also allows the deprecated *-shadow values,
// already excluded from this control's own Appearance enum): matches what Dropdown/Combobox
// accept too, so it can be passed to any of the four controls that take it without a cast.
export type FieldAppearance = "outline" | "underline" | "filled-darker" | "filled-lighter";

export interface FieldState {
    value: string;
    checked: boolean;
    selectedKey: string;
    // Text the user is currently typing into the combobox; "" means "show the selection text".
    comboQuery: string;
}

export interface FieldViewProps {
    store: Store<FieldState>;
    controlType: FieldControlType;
    label: string | undefined;
    info: string | undefined;
    hint: string | undefined;
    required: boolean;
    validationState: FieldProps["validationState"];
    validationMessage: string | undefined;
    orientation: FieldProps["orientation"];
    size: "small" | "medium" | "large";
    appearance: FieldAppearance;
    type: InputProps["type"];
    placeholder: string | undefined;
    disabled: boolean;
    items: DatasetItem[];
    onChangeValue: (value: string) => void;
    onChangeChecked: (checked: boolean) => void;
    onSelectKey: (key: string) => void;
    onComboType: (query: string) => void;
}

const isCheckLike = (controlType: FieldControlType): boolean => controlType === "checkbox" || controlType === "switch";

export const FieldView = (props: FieldViewProps): React.ReactElement => {
    const state = useStore(props.store);
    const { controlType, label, info, items, disabled } = props;
    const selectedText = items.find((i) => i.key === state.selectedKey)?.text ?? "";

    // Fluent's own InfoLabel pattern (FieldInfo.stories.tsx): replace Field's label slot with a
    // render function that swaps in InfoLabel, passing through the props Field would have given
    // its own plain Label slot. Checkbox/Switch have their own built-in label instead
    // (FieldComponentExamples.stories.tsx: "Checkboxes use their own label instead of the Field
    // label"), so Field's wrapper label slot stays unset for those two.
    const labelSlot = isCheckLike(controlType)
        ? undefined
        : info
          ? {
                children: (_: unknown, slotProps: LabelProps): React.ReactElement => (
                    <InfoLabel {...slotProps} info={info}>
                        {label}
                    </InfoLabel>
                ),
            }
          : label;

    let control: React.ReactElement;
    switch (controlType) {
        case "textarea":
            control = (
                <Textarea
                    size={props.size}
                    // Textarea has no "underline" appearance (unlike Input/Dropdown/Combobox); fall
                    // back to "outline", same exclusion already made in the dedicated Textarea control's own spec.
                    appearance={props.appearance === "underline" ? "outline" : props.appearance}
                    value={state.value}
                    placeholder={props.placeholder}
                    disabled={disabled}
                    onChange={(_ev, data) => props.onChangeValue(data.value)}
                />
            );
            break;
        case "checkbox":
            control = (
                <Checkbox
                    label={label}
                    checked={state.checked}
                    size={props.size === "large" ? "large" : "medium"}
                    disabled={disabled}
                    onChange={(_ev, data) => props.onChangeChecked(data.checked === true)}
                />
            );
            break;
        case "switch":
            control = (
                <Switch
                    label={label}
                    checked={state.checked}
                    disabled={disabled}
                    onChange={(_ev, data) => props.onChangeChecked(data.checked)}
                />
            );
            break;
        case "dropdown":
            control = (
                <Dropdown
                    size={props.size}
                    appearance={props.appearance}
                    placeholder={props.placeholder}
                    value={selectedText}
                    selectedOptions={state.selectedKey ? [state.selectedKey] : []}
                    disabled={disabled}
                    onOptionSelect={(_ev, data) => props.onSelectKey(data.optionValue ?? "")}
                >
                    {renderOptions(items)}
                </Dropdown>
            );
            break;
        case "combobox": {
            const query = state.comboQuery.trim();
            const visible = query === "" ? items : items.filter((i) => matchesQuery(i, query));
            control = (
                <Combobox
                    size={props.size}
                    appearance={props.appearance}
                    placeholder={props.placeholder}
                    value={state.comboQuery || selectedText}
                    selectedOptions={state.selectedKey ? [state.selectedKey] : []}
                    disabled={disabled}
                    onChange={(ev) => props.onComboType((ev.target as HTMLInputElement).value)}
                    onOptionSelect={(_ev, data) => {
                        props.onComboType("");
                        props.onSelectKey(data.optionValue ?? "");
                    }}
                >
                    {renderOptions(visible)}
                </Combobox>
            );
            break;
        }
        case "radiogroup":
            control = (
                <RadioGroup value={state.selectedKey} disabled={disabled} required={props.required} onChange={(_ev, data) => props.onSelectKey(data.value)}>
                    {items.map((item) => (
                        <Radio key={item.key} value={item.key} label={item.text} disabled={item.disabled || undefined} />
                    ))}
                </RadioGroup>
            );
            break;
        default:
            control = (
                <Input
                    size={props.size}
                    appearance={props.appearance}
                    type={props.type}
                    value={state.value}
                    placeholder={props.placeholder}
                    disabled={disabled}
                    onChange={(_ev, data) => props.onChangeValue(data.value)}
                />
            );
    }

    return (
        <FluentField
            label={labelSlot}
            hint={props.hint}
            required={props.required}
            validationState={props.validationState}
            validationMessage={props.validationMessage}
            orientation={props.orientation}
            size={props.size}
        >
            {control}
        </FluentField>
    );
};
