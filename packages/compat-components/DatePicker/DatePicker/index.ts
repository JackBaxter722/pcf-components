import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { Field, FluentProvider, webLightTheme } from "@fluentui/react-components";
import { DatePicker as FluentDatePicker, DatePickerProps } from "@fluentui/react-datepicker-compat";
import { fieldProps } from "../../../core/field";
import { InputEventChannel } from "../../../core/inputEvent";
import { Store, useStore } from "../../../core/store";
import { SizeTracker, withSizeReporting } from "../../../core/size";
import { DateFormat, formatDate, parseDate, parseIso, toDateOnly, toIso } from "./dateUtils";
import { InputEvents } from "./ManifestConstants";

interface DatePickerState {
    selected: Date | null;
    open: boolean;
}

interface ViewProps {
    store: Store<DatePickerState>;
    inputs: IInputs;
    disabled: boolean;
    format: DateFormat;
    onSelect: (date: Date | null | undefined) => void;
    onOpen: (open: boolean) => void;
    onValidation: (error: string) => void;
}

const DAYS = ["sunday", "monday", "tuesday", "wednesday", "thursday", "friday", "saturday"];

const View = (props: ViewProps): React.ReactElement => {
    const state = useStore(props.store);
    const p = props.inputs;
    const field = fieldProps(p);
    const format = props.format;

    return React.createElement(
        FluentProvider,
        { theme: webLightTheme },
        React.createElement(
            Field,
            {
                label: field.label,
                hint: field.hint,
                required: field.required,
                validationState: field.validationState,
                validationMessage: field.validationMessage,
                orientation: field.orientation,
            },
            React.createElement<DatePickerProps>(FluentDatePicker, {
                value: state.selected,
                open: state.open,
                disabled: props.disabled,
                placeholder: p.Placeholder.raw ?? undefined,
                minDate: toDateOnly(p.MinDate.raw) ?? undefined,
                maxDate: toDateOnly(p.MaxDate.raw) ?? undefined,
                formatDate: (date) => formatDate(format, date),
                parseDateFromString: (text) => parseDate(format, text),
                firstDayOfWeek: Math.max(0, DAYS.indexOf(p.FirstDayOfWeek.raw ?? "sunday")) as DatePickerProps["firstDayOfWeek"],
                showWeekNumbers: p.ShowWeekNumbers.raw === true,
                allowTextInput: p.AllowTextInput.raw === true,
                showGoToToday: p.ShowGoToToday.raw === true,
                isMonthPickerVisible: p.IsMonthPickerVisible.raw !== false,
                highlightCurrentMonth: p.HighlightCurrentMonth.raw === true,
                highlightSelectedMonth: p.HighlightSelectedMonth.raw === true,
                inlinePopup: p.InlinePopup.raw === true,
                appearance: p.Appearance.raw ?? "outline",
                size: p.Size.raw ?? "medium",
                onSelectDate: props.onSelect,
                onOpenChange: props.onOpen,
                onValidationResult: (data) => props.onValidation(data.error ?? ""),
            }),
        ),
    );
};

export class DatePicker implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private readonly size = new SizeTracker(() => this.notifyOutputChanged());
    private context: ComponentFramework.Context<IInputs>;
    private readonly store = new Store<DatePickerState>({ selected: null, open: false });
    private lastDateInput: string | undefined;
    private lastEmittedIso: string | undefined;
    private validationError = "";
    private eventName = "";
    private eventKey = "";
    private eventValue = "";
    private readonly channel = new InputEventChannel({
        [InputEvents.Open]: () => this.setOpen(true),
        [InputEvents.Close]: () => this.setOpen(false),
        [InputEvents.Clear]: () => this.select(null, "Clear"),
        [InputEvents.SetDate]: (arg) => {
            const date = parseIso(arg);
            if (date) this.select(date, "Change");
        },
    });

    constructor() {
        // Empty
    }

    public init(
        context: ComponentFramework.Context<IInputs>,
        notifyOutputChanged: () => void,
    ): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.size.attach(context);
        this.context = context;
    }

    private get format(): DateFormat {
        return (this.context.parameters.DateFormat.raw as DateFormat | null) ?? "iso";
    }

    private select(date: Date | null | undefined, name: string): void {
        const next = toDateOnly(date);
        const state = this.store.get();
        if (toIso(state.selected) === toIso(next)) return;
        this.store.set({ ...state, selected: next });
        this.eventName = next ? name : "Clear";
        this.eventKey = toIso(next);
        this.eventValue = formatDate(this.format, next);
        this.notifyOutputChanged();
        this.context.events.OnChange();
    }

    private setOpen(open: boolean): void {
        const state = this.store.get();
        if (state.open === open) return;
        this.store.set({ ...state, open });
        this.eventName = "OpenChange";
        this.eventKey = "";
        this.eventValue = String(open);
        this.notifyOutputChanged();
        this.context.events.OnOpenChange();
    }

    private setValidation(error: string): void {
        if (error === this.validationError) return;
        this.validationError = error;
        this.notifyOutputChanged();
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;

        // Apply SelectedDate only when Power Fx changed it, not when our own output is echoed back.
        const input = toIso(context.parameters.SelectedDate.raw);
        if (input !== this.lastDateInput) {
            const first = this.lastDateInput === undefined;
            this.lastDateInput = input;
            const state = this.store.get();
            if (input !== this.lastEmittedIso && input !== toIso(state.selected) && !(first && input === "")) {
                this.store.set({ ...state, selected: toDateOnly(context.parameters.SelectedDate.raw) });
                this.notifyOutputChanged();
            }
        }
        this.channel.process(context.parameters.InputEvent.raw);

        return withSizeReporting(this.size, React.createElement(View, {
            store: this.store,
            inputs: context.parameters,
            disabled: context.mode.isControlDisabled,
            format: this.format,
            onSelect: (date) => this.select(date, "Change"),
            onOpen: (open) => this.setOpen(open),
            onValidation: (error) => this.setValidation(error),
        }));
    }

    public getOutputs(): IOutputs {
        const { selected, open } = this.store.get();
        this.lastEmittedIso = toIso(selected);
        return {
            ...this.size.outputs(),
            // null clears the bound date column; IOutputs only types Date | undefined.
            SelectedDate: selected as unknown as Date | undefined,
            SelectedDateText: this.lastEmittedIso,
            IsOpen: open,
            ValidationError: this.validationError,
            EventName: this.eventName,
            EventKey: this.eventKey,
            EventValue: this.eventValue,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
