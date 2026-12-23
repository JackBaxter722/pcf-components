import * as React from "react";
import {
    Avatar,
    Field,
    FluentProvider,
    Tag,
    TagPicker,
    TagPickerControl,
    TagPickerGroup,
    TagPickerInput,
    TagPickerList,
    TagPickerOption,
    webLightTheme,
} from "@fluentui/react-components";
import { DatasetItem } from "../../../core/dataset";
import { fieldProps } from "../../../core/field";
import { Store, useStore } from "../../../core/store";
import { IInputs } from "./generated/ManifestTypes";

export interface PickerState {
    selected: string[];
    open: boolean;
    query: string;
}

export interface PeoplePickerViewProps {
    store: Store<PickerState>;
    inputs: IInputs;
    people: DatasetItem[];
    images: Map<string, string>;
    disabled: boolean;
    onSelect: (value: string, selectedOptions: string[]) => void;
    onOpen: (open: boolean) => void;
    onQuery: (query: string) => void;
}

const avatar = (person: { text: string; key: string }, images: Map<string, string>): React.ReactElement => {
    const src = images.get(person.key);
    return (
        <Avatar
            shape="circular"
            aria-hidden
            name={person.text}
            color="colorful"
            image={src ? { src } : undefined}
        />
    );
};

export const PeoplePickerView = (props: PeoplePickerViewProps): React.ReactElement => {
    const state = useStore(props.store);
    const p = props.inputs;
    const field = fieldProps(p);
    const query = state.query.trim().toLowerCase();
    const byKey = new Map(props.people.map((person) => [person.key, person]));

    const suggestions = props.people.filter(
        (person) =>
            !person.disabled &&
            !state.selected.includes(person.key) &&
            (query === "" || person.text.toLowerCase().includes(query) || (person.secondaryText ?? "").toLowerCase().includes(query)),
    );

    return (
        <FluentProvider theme={webLightTheme}>
            <Field
                label={field.label}
                hint={field.hint}
                required={field.required}
                validationState={field.validationState}
                validationMessage={field.validationMessage}
                orientation={field.orientation}
            >
                <TagPicker
                    appearance={p.Appearance.raw ?? "outline"}
                    size={p.Size.raw ?? "medium"}
                    inline={p.Inline.raw === true}
                    disabled={props.disabled}
                    selectedOptions={state.selected}
                    open={state.open}
                    onOptionSelect={(_ev, data) => props.onSelect(data.value, data.selectedOptions)}
                    onOpenChange={(_ev, data) => props.onOpen(data.open)}
                >
                    <TagPickerControl>
                        <TagPickerGroup aria-label="Selected people">
                            {state.selected.map((key) => {
                                const person = byKey.get(key);
                                const text = person?.text ?? key;
                                return (
                                    <Tag
                                        key={key}
                                        value={key}
                                        shape="rounded"
                                        dismissible
                                        media={avatar({ text, key }, props.images)}
                                        secondaryText={person?.secondaryText}
                                    >
                                        {text}
                                    </Tag>
                                );
                            })}
                        </TagPickerGroup>
                        <TagPickerInput
                            aria-label={field.label ?? "Search people"}
                            placeholder={p.Placeholder.raw ?? undefined}
                            value={state.query}
                            onChange={(ev: React.ChangeEvent<HTMLInputElement>) => props.onQuery(ev.target.value)}
                        />
                    </TagPickerControl>
                    <TagPickerList>
                        {suggestions.length > 0
                            ? suggestions.map((person) => (
                                  <TagPickerOption
                                      key={person.key}
                                      value={person.key}
                                      text={person.text}
                                      media={avatar(person, props.images)}
                                      secondaryContent={person.secondaryText}
                                  >
                                      {person.text}
                                  </TagPickerOption>
                              ))
                            : (
                                  // role="status" (an implicit polite live region) so a screen-reader
                                  // user hears the empty result, not silence, after a query matches no one.
                                  <div key="no-matches" role="status" style={{ padding: "6px 12px" }}>
                                      No matches
                                  </div>
                              )}
                    </TagPickerList>
                </TagPicker>
            </Field>
        </FluentProvider>
    );
};
