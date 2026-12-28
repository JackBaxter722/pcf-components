import * as React from "react";
import { Field, FluentProvider, webLightTheme } from "@fluentui/react-components";
import { DatePicker as FluentDatePicker, DatePickerProps } from "@fluentui/react-datepicker-compat";
import { IInputs } from "./generated/ManifestTypes";
import { fieldProps } from "../../../core/field";
import { Store, useStore } from "../../../core/store";
import { DateFormat, formatDate, parseDate, toDateOnly } from "./dateUtils";

export interface DatePickerState {
    selected: Date | null;
    open: boolean;
}

export interface DatePickerViewProps {
    store: Store<DatePickerState>;
    inputs: IInputs;
    disabled: boolean;
    format: DateFormat;
    onSelect: (date: Date | null | undefined) => void;
    onOpen: (open: boolean) => void;
    onValidation: (error: string) => void;
}

const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

export const DatePickerView = (props: DatePickerViewProps): React.ReactElement => {
    const state = useStore(props.store);
    const p = props.inputs;
    const field = fieldProps(p);
    const format = props.format;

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
                <FluentDatePicker
                    value={state.selected}
                    open={state.open}
                    disabled={props.disabled}
                    placeholder={p.Placeholder.raw ?? undefined}
                    minDate={toDateOnly(p.MinDate.raw) ?? undefined}
                    maxDate={toDateOnly(p.MaxDate.raw) ?? undefined}
                    formatDate={(date) => formatDate(format, date)}
                    parseDateFromString={(text) => parseDate(format, text)}
                    firstDayOfWeek={Math.max(0, DAYS.indexOf(p.FirstDayOfWeek.raw ?? "sunday")) as DatePickerProps["firstDayOfWeek"]}
                    showWeekNumbers={p.ShowWeekNumbers.raw === true}
                    allowTextInput={p.AllowTextInput.raw === true}
                    showGoToToday={p.ShowGoToToday.raw !== false}
                    isMonthPickerVisible={p.IsMonthPickerVisible.raw !== false}
                    highlightCurrentMonth={p.HighlightCurrentMonth.raw === true}
                    highlightSelectedMonth={p.HighlightSelectedMonth.raw === true}
                    inlinePopup={p.InlinePopup.raw === true}
                    appearance={p.Appearance.raw ?? "outline"}
                    size={p.Size.raw ?? "medium"}
                    onSelectDate={props.onSelect}
                    onOpenChange={props.onOpen}
                    onValidationResult={(data) => props.onValidation(data.error ?? "")}
                />
            </Field>
        </FluentProvider>
    );
};
