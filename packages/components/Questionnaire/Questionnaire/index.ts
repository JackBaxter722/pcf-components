import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { Button, ProgressBar } from "@fluentui/react-components";
import { FormDef, FormValues, parseJson, answeredProgress, parseFormDef, sectionStatus, validateForm, visibleSections } from "../../../core/forms";
import { renderStepNav } from "../../../core/stepNav";
import { renderSection } from "../../../core/formView";
import { mergeValues, useFormState } from "../../../core/useFormState";

interface QuestionnaireViewProps {
    def: FormDef;
    valuesJson: string | null;
    paged: boolean;
    columns: 1 | 2 | 3;
    size: "small" | "medium" | "large";
    showProgress: boolean;
    showStepNav: boolean;
    reportedSteps: string;
    showNumbers: boolean;
    readOnly: boolean;
    disabled: boolean;
    showSubmit: boolean;
    submitLabel: string;
    nextLabel: string;
    backLabel: string;
    attachmentsJson: string | null;
    onFileUpload: (key: string, file: { name: string; type: string; data: string }) => void;
    onChange: (values: FormValues, changedKey: string | undefined, page: number) => void;
    onPageChange: (page: number) => void;
    onSteps: (stepsJson: string) => void;
    onSubmit: () => void;
}

function QuestionnaireView(p: QuestionnaireViewProps): React.ReactElement {
    const [page, setPage] = React.useState(0);
    const pageRef = React.useRef(0);
    pageRef.current = page;
    const state = useFormState(p.def, p.valuesJson, "blur", (values, key) => p.onChange(values, key, pageRef.current));
    const sections = visibleSections(p.def, state.values);
    const current = Math.min(page, Math.max(sections.length - 1, 0));
    const isLast = current >= sections.length - 1;
    const shown = p.paged ? sections.slice(current, current + 1) : sections;

    // Number visible questions across the whole questionnaire so numbering stays stable between pages.
    let n = 0;
    const numbered = sections.map((s) => ({
        ...s,
        fields: s.fields.map((f) => ({ ...f, label: p.showNumbers && f.label ? `${++n}. ${f.label}` : f.label })),
    }));
    const numberedShown = p.paged ? numbered.slice(current, current + 1) : numbered;

    const [localThumbs, setLocalThumbs] = React.useState<Record<string, string>>({});
    const hostThumbs = parseJson<Record<string, string>>(p.attachmentsJson, {});
    const attach = (key: string, file: File): void => {
        const reader = new FileReader();
        reader.onload = () => {
            const data = String(reader.result ?? "");
            setLocalThumbs((t) => ({ ...t, [key]: data }));
            p.onFileUpload(key, { name: file.name, type: file.type, data });
        };
        reader.readAsDataURL(file);
    };

    const options = {
        attachments: { ...localThumbs, ...hostThumbs },
        onAttach: attach,
        size: p.size,
        orientation: "vertical" as const,
        readOnly: p.readOnly,
        disabled: p.disabled,
        values: state.values,
        errors: state.errors,
        onChange: state.setValue,
        onBlur: state.touch,
    };
    const progress = answeredProgress(p.def, state.values);

    const sectionRefs = React.useRef<Record<string, HTMLElement | null>>({});
    const stepKeys = sections.map((s, i) => s.key ?? `section-${i}`);
    const steps = sections.map((s, i) => ({
        key: stepKeys[i],
        title: s.title ?? `Step ${i + 1}`,
        status: sectionStatus(s, state.values, state.allErrors, state.errors),
    }));
    const stepsJson = JSON.stringify(Object.fromEntries(steps.map((st) => [st.key, st.status])));
    React.useEffect(() => {
        if (stepsJson !== p.reportedSteps) p.onSteps(stepsJson);
        // p.reportedSteps is the last value reported; only the computed JSON should trigger this.
    }, [stepsJson]);

    // Leaving a page surfaces its validation messages so the step icon reflects problems.
    const go = (to: number): void => {
        if (p.paged && to !== current) state.showErrorsFor(shown.flatMap((s) => s.fields.map((f) => f.key)));
        setPage(to);
        p.onPageChange(to);
    };
    const selectStep = (key: string, index: number): void => {
        if (p.paged) go(index);
        else sectionRefs.current[key]?.scrollIntoView?.({ behavior: "smooth", block: "start" });
    };
    const next = (): void => {
        const keys = shown.flatMap((s) => s.fields.map((f) => f.key));
        state.showErrorsFor(keys);
        if (keys.every((k) => !state.allErrors[k])) go(current + 1);
    };

    const formEl = React.createElement(
        "form",
        {
            noValidate: true,
            style: { display: "flex", flexDirection: "column", gap: 20, flex: "1 1 320px", minWidth: 0 },
            onSubmit: (e: React.FormEvent) => {
                e.preventDefault();
                if (p.paged && !isLast) return next();
                state.markSubmitted();
                if (Object.keys(state.allErrors).length === 0) p.onSubmit();
            },
        },
        p.showProgress
            ? React.createElement(
                  "div",
                  null,
                  React.createElement(ProgressBar, { value: progress.total ? progress.answered / progress.total : 0, thickness: "medium" }),
                  React.createElement(
                      "div",
                      { style: { fontSize: 12, opacity: 0.75, marginTop: 4 } },
                      p.paged && sections.length > 1
                          ? `Page ${current + 1} of ${sections.length} · ${progress.answered}/${progress.total} answered`
                          : `${progress.answered}/${progress.total} answered`,
                  ),
              )
            : null,
        numberedShown.map((s, i) => {
            const idx = p.paged ? current : i;
            return React.createElement(
                "div",
                { key: stepKeys[idx], ref: (el: HTMLDivElement | null) => (sectionRefs.current[stepKeys[idx]] = el) },
                renderSection(s, p.def.columns ?? p.columns, 220, options, stepKeys[idx]),
            );
        }),
        React.createElement(
            "div",
            { style: { display: "flex", gap: 8 } },
            p.paged && current > 0
                ? React.createElement(Button, { type: "button", onClick: () => go(current - 1) }, p.backLabel)
                : null,
            p.paged && !isLast
                ? React.createElement(Button, { type: "submit", appearance: "primary" }, p.nextLabel)
                : p.showSubmit
                  ? React.createElement(Button, { type: "submit", appearance: "primary", disabled: p.disabled || p.readOnly }, p.submitLabel)
                  : null,
        ),
    );

    if (!p.showStepNav || steps.length === 0) return formEl;
    return React.createElement(
        "div",
        { style: { display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-start" } },
        renderStepNav(steps, p.paged ? stepKeys[current] : undefined, p.disabled, selectStep),
        formEl,
    );
}

export class Questionnaire implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private outputs: IOutputs = {};
    private defJson: string | null = null;
    private def: FormDef = { sections: [] };
    private seededFrom: string | null | undefined;
    private page = 0;

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
    }

    private refreshOutputs(values: FormValues): void {
        const errors = validateForm(this.def, values);
        const { answered, total } = answeredProgress(this.def, values);
        this.outputs = {
            Answers: JSON.stringify(values),
            IsComplete: Object.keys(errors).length === 0,
            Progress: total === 0 ? 0 : Math.round((answered / total) * 100),
            CurrentPage: this.page,
            Errors: JSON.stringify(errors),
            Steps: this.outputs.Steps,
            UploadKey: this.outputs.UploadKey,
            UploadFileName: this.outputs.UploadFileName,
            UploadFileType: this.outputs.UploadFileType,
            UploadFileData: this.outputs.UploadFileData,
        };
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        const p = context.parameters;
        const defJson = p.Definition.raw ?? null;
        if (defJson !== this.defJson) {
            this.defJson = defJson;
            this.def = parseFormDef(defJson);
            this.seededFrom = undefined;
        }
        const answersJson = p.Answers.raw ?? null;
        if (this.seededFrom !== answersJson) {
            this.seededFrom = answersJson;
            this.refreshOutputs(mergeValues(this.def, answersJson));
        }
        const columns = Number(p.Columns.raw ?? "1");

        return React.createElement(QuestionnaireView, {
            def: this.def,
            valuesJson: answersJson,
            paged: p.Layout.raw === "paged",
            columns: columns === 2 || columns === 3 ? columns : 1,
            size: p.Size.raw ?? "medium",
            showProgress: p.ShowProgress.raw !== false,
            showStepNav: p.ShowStepNav.raw !== false,
            reportedSteps: this.outputs.Steps ?? "",
            showNumbers: p.ShowQuestionNumbers.raw !== false,
            readOnly: p.ReadOnly.raw === true,
            disabled: context.mode.isControlDisabled,
            showSubmit: p.ShowSubmit.raw !== false,
            submitLabel: p.SubmitLabel.raw ?? "Submit",
            nextLabel: p.NextLabel.raw ?? "Next",
            backLabel: p.BackLabel.raw ?? "Back",
            attachmentsJson: p.Attachments.raw ?? null,
            onFileUpload: (key, file) => {
                this.outputs = { ...this.outputs, UploadKey: key, UploadFileName: file.name, UploadFileType: file.type, UploadFileData: file.data };
                this.notifyOutputChanged();
                this.context.events.OnFileUpload();
            },
            onChange: (values, _key, page) => {
                this.page = page;
                this.refreshOutputs(values);
                this.seededFrom = this.outputs.Answers;
                this.notifyOutputChanged();
                this.context.events.OnChange();
            },
            onPageChange: (page) => {
                this.page = page;
                this.outputs = { ...this.outputs, CurrentPage: page };
                this.notifyOutputChanged();
                this.context.events.OnPageChange();
            },
            onSteps: (stepsJson) => {
                this.outputs = { ...this.outputs, Steps: stepsJson };
                this.notifyOutputChanged();
            },
            onSubmit: () => this.context.events.OnSubmit(),
        });
    }

    public getOutputs(): IOutputs {
        return this.outputs;
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
