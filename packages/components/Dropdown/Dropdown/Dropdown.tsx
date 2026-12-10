import * as React from "react";
import { Dropdown as FluentDropdown, DropdownProps, Field, FieldProps } from "@fluentui/react-components";
import { DatasetItem } from "../../../core/dataset";
import { Store, useStore } from "../../../core/store";
import { normaliseSelection, renderOptions, textsForKeys } from "../../../core/options";

export interface DropdownState {
    selected: string[];
    open: boolean;
}

export interface DropdownViewProps {
    store: Store<DropdownState>;
    items: DatasetItem[];
    label: string | undefined;
    hint: string | undefined;
    required: boolean;
    validationState: FieldProps["validationState"];
    validationMessage: string | undefined;
    orientation: FieldProps["orientation"];
    appearance: DropdownProps["appearance"];
    size: DropdownProps["size"];
    multiselect: boolean;
    clearable: boolean;
    inlinePopup: boolean;
    placeholder: string | undefined;
    positioning: DropdownProps["positioning"];
    disabled: boolean;
    onSelect: (keys: string[], key: string, name: string) => void;
    onOpen: (open: boolean) => void;
}

export const DropdownView = (props: DropdownViewProps): React.ReactElement => {
    const state = useStore(props.store);
    const selected = normaliseSelection(state.selected, props.multiselect);

    return (
        <Field
            label={props.label}
            hint={props.hint}
            required={props.required}
            validationState={props.validationState}
            validationMessage={props.validationMessage}
            orientation={props.orientation}
        >
            <FluentDropdown
                appearance={props.appearance}
                size={props.size}
                multiselect={props.multiselect}
                clearable={props.clearable}
                inlinePopup={props.inlinePopup}
                placeholder={props.placeholder}
                positioning={props.positioning}
                disabled={props.disabled}
                selectedOptions={selected}
                // Options are only mounted while the list is open, so Fluent cannot derive the trigger text itself.
                value={textsForKeys(selected, props.items).join(", ")}
                open={state.open}
                onOptionSelect={(_ev, data) => {
                    const cleared = data.optionValue === undefined;
                    props.onSelect(data.selectedOptions, data.optionValue ?? "", cleared ? "Clear" : "Select");
                }}
                onOpenChange={(_ev, data) => props.onOpen(data.open)}
            >
                {renderOptions(props.items)}
            </FluentDropdown>
        </Field>
    );
};
