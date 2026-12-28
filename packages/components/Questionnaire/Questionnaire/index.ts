import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import { FormDef, FormValues, answeredProgress, parseFormDef, validateForm } from "../../../core/forms";
import { mergeValues } from "../../../core/useFormState";
import { QuestionnaireView } from "./Questionnaire";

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
            progressBarShape: p.ProgressBarShape.raw === "square" ? "square" : "rounded",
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
