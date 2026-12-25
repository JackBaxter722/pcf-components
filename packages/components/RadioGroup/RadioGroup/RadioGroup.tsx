import * as React from "react";
import { Field, FieldProps, Radio, RadioGroup as FluentRadioGroup, RadioGroupProps } from "@fluentui/react-components";
import { DatasetItem } from "../../../core/dataset";

export interface RadioGroupViewProps {
    items: DatasetItem[];
    selectedKey: string;
    layout: RadioGroupProps["layout"];
    label: string | undefined;
    hint: string | undefined;
    required: boolean;
    validationState: FieldProps["validationState"];
    validationMessage: string | undefined;
    orientation: FieldProps["orientation"];
    disabled: boolean;
    onSelect: (key: string) => void;
}

export const RadioGroupView = (props: RadioGroupViewProps): React.ReactElement => {
    return (
        <Field
            label={props.label}
            hint={props.hint}
            required={props.required}
            validationState={props.validationState}
            validationMessage={props.validationMessage}
            orientation={props.orientation}
        >
            <FluentRadioGroup
                layout={props.layout}
                value={props.selectedKey}
                disabled={props.disabled}
                required={props.required}
                onChange={(_ev, data) => props.onSelect(data.value)}
            >
                {props.items.map((item) => (
                    <Radio key={item.key} value={item.key} label={item.text} disabled={item.disabled || undefined} />
                ))}
            </FluentRadioGroup>
        </Field>
    );
};
