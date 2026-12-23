import * as React from "react";
import { Combobox as FluentCombobox, Field } from "@fluentui/react-components";
import { IInputs } from "./generated/ManifestTypes";
import { DatasetItem } from "../../../core/dataset";
import { fieldProps } from "../../../core/field";
import { Store, useStore } from "../../../core/store";
import { normaliseSelection, renderOptions } from "../../../core/options";

export interface ComboboxState {
    selected: string[];
    open: boolean;
    // Text typed by the user (or set through Value); undefined means "show the selection text".
    typed: string | undefined;
}

export interface ComboboxViewProps {
    store: Store<ComboboxState>;
    inputs: IInputs;
    items: DatasetItem[];
    disabled: boolean;
    displayText: (state: ComboboxState) => string;
    onType: (ev: React.ChangeEvent<HTMLInputElement>) => void;
    onSelect: (keys: string[], key: string, cleared: boolean, ev: Event) => void;
    onOpen: (open: boolean) => void;
    onBlur: () => void;
}

function matchesQuery(item: DatasetItem, query: string): boolean {
    const q = query.trim().toLowerCase();
    return item.text.toLowerCase().includes(q) || (item.secondaryText ?? "").toLowerCase().includes(q);
}

export const ComboboxView = (props: ComboboxViewProps): React.ReactElement => {
    const state = useStore(props.store);
    const p = props.inputs;
    const field = fieldProps(p);
    const multiselect = p.Multiselect.raw === true;
    const query = state.typed?.trim() ?? "";
    const visible = query === "" ? props.items : props.items.filter((i) => i.itemType !== "header" && i.itemType !== "divider" && matchesQuery(i, query));
    const options =
        visible.length > 0
            ? renderOptions(visible)
            : [
                  // role="status" (an implicit polite live region) so a screen-reader user hears
                  // the empty result, not silence, after typing a query that matches nothing.
                  <div key="no-results" role="status" style={{ padding: "6px 12px" }}>
                      No results
                  </div>,
              ];

    return (
        <Field
            label={field.label}
            hint={field.hint}
            required={field.required}
            validationState={field.validationState}
            validationMessage={field.validationMessage}
            orientation={field.orientation}
        >
            <FluentCombobox
                appearance={p.Appearance.raw ?? "outline"}
                size={p.Size.raw ?? "medium"}
                multiselect={multiselect}
                freeform={p.Freeform.raw === true}
                clearable={p.Clearable.raw === true}
                inlinePopup={p.InlinePopup.raw === true}
                placeholder={p.Placeholder.raw ?? undefined}
                positioning={p.Positioning.raw ?? "below"}
                disabled={props.disabled}
                selectedOptions={normaliseSelection(state.selected, multiselect)}
                value={props.displayText(state)}
                open={state.open}
                onChange={props.onType}
                onBlur={props.onBlur}
                onOptionSelect={(ev, data) => props.onSelect(data.selectedOptions, data.optionValue ?? "", data.optionValue === undefined, ev.nativeEvent)}
                onOpenChange={(_ev, data) => props.onOpen(data.open)}
            >
                {options}
            </FluentCombobox>
        </Field>
    );
};
