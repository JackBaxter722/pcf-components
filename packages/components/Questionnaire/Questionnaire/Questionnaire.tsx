import * as React from "react";
import { Button, ProgressBar } from "@fluentui/react-components";
import { FormDef, FormValues, parseJson, answeredProgress, sectionStatus, visibleSections } from "../../../core/forms";
import { renderStepNav } from "../../../core/stepNav";
import { focusFirstInvalidField, renderSection } from "../../../core/formView";
import { useFormState } from "../../../core/useFormState";
import { fileTypeIconElement } from "../../../core/fileTypeIcon";

export interface QuestionnaireViewProps {
    def: FormDef;
    valuesJson: string | null;
    paged: boolean;
    columns: 1 | 2 | 3;
    size: "small" | "medium" | "large";
    showProgress: boolean;
    progressBarShape: "rounded" | "square";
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

export function QuestionnaireView(p: QuestionnaireViewProps): React.ReactElement {
    const formRef = React.useRef<HTMLFormElement>(null);
    const [page, setPage] = React.useState(0);
    const pageRef = React.useRef(0);
    pageRef.current = page;
    const state = useFormState(p.def, p.valuesJson, "blur", (values, key) => p.onChange(values, key, pageRef.current));
    const sections = visibleSections(p.def, state.values);
    const current = Math.min(page, Math.max(sections.length - 1, 0));
    const isLast = current >= sections.length - 1;
    const shown = p.paged ? sections.slice(current, current + 1) : sections;
    const [showSummary, setShowSummary] = React.useState(false);

    // Number visible questions across the whole questionnaire so numbering stays stable between pages.
    let n = 0;
    const numbered = sections.map((s) => ({
        ...s,
        fields: s.fields.map((f) => ({ ...f, label: p.showNumbers && f.label ? `${++n}. ${f.label}` : f.label })),
    }));
    const numberedShown = p.paged ? numbered.slice(current, current + 1) : numbered;

    const [localThumbs, setLocalThumbs] = React.useState<Record<string, { src: string; name: string }>>({});
    const hostThumbs = parseJson<Record<string, string>>(p.attachmentsJson, {});
    const attach = (key: string, file: File): void => {
        const reader = new FileReader();
        reader.onload = () => {
            const data = typeof reader.result === "string" ? reader.result : "";
            setLocalThumbs((t) => ({ ...t, [key]: { src: data, name: file.name } }));
            p.onFileUpload(key, { name: file.name, type: file.type, data });
        };
        reader.readAsDataURL(file);
    };

    const options = {
        attachments: { ...localThumbs, ...hostThumbs },
        onAttach: attach,
        fileTypeIcon: (extension: string | undefined) => fileTypeIconElement({ extension, size: 16 }),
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
        setShowSummary(false);
        setPage(to);
        p.onPageChange(to);
    };
    const selectStep = (key: string, index: number): void => {
        if (p.paged) go(index);
        else sectionRefs.current[key]?.scrollIntoView?.({ behavior: "smooth", block: "start" });
    };
    // Errors the user can act on right now: the current page when paged, everything when not
    // (validateForm already only reports visible fields, so allErrors is exactly that in that case).
    const visibleErrorKeys = (p.paged ? shown.flatMap((s) => s.fields.map((f) => f.key)) : Object.keys(state.allErrors)).filter(
        (k) => state.allErrors[k],
    );
    const next = (): void => {
        const keys = shown.flatMap((s) => s.fields.map((f) => f.key));
        state.showErrorsFor(keys);
        const invalid = keys.filter((k) => state.allErrors[k]);
        if (invalid.length === 0) return go(current + 1);
        setShowSummary(true);
        focusFirstInvalidField(formRef.current, invalid);
    };

    const progressFraction = progress.total ? progress.answered / progress.total : 0;
    // Mirrors the per-section status already tracked for the step navigator (steps, above),
    // so the progress bar reflects the same error/complete signal instead of always sitting at
    // Fluent's brand default.
    const progressColor: "brand" | "success" | "error" | undefined = steps.some((s) => s.status === "error")
        ? "error"
        : progress.total > 0 && progress.answered === progress.total
          ? "success"
          : undefined;
    const progressText =
        p.paged && sections.length > 1
            ? `Page ${current + 1} of ${sections.length} · ${progress.answered}/${progress.total} answered`
            : `${progress.answered}/${progress.total} answered`;

    const formEl = (
        <form
            ref={formRef}
            noValidate
            style={{ display: "flex", flexDirection: "column", gap: 20, flex: "1 1 320px", minWidth: 0 }}
            onSubmit={(e: React.FormEvent) => {
                e.preventDefault();
                if (p.paged && !isLast) return next();
                state.markSubmitted();
                const invalid = Object.keys(state.allErrors);
                if (invalid.length === 0) {
                    setShowSummary(false);
                    return p.onSubmit();
                }
                setShowSummary(true);
                focusFirstInvalidField(formRef.current, invalid);
            }}
        >
            {showSummary && visibleErrorKeys.length > 0 ? (
                <div
                    role="alert"
                    style={{ padding: 12, borderRadius: 4, border: "1px solid currentColor", color: "var(--colorPaletteRedForeground1, #b10e1e)" }}
                >
                    <div style={{ fontWeight: 600, marginBottom: 4 }}>
                        {visibleErrorKeys.length === 1 ? "There is 1 problem" : `There are ${visibleErrorKeys.length} problems`}
                    </div>
                    <ul style={{ margin: 0, paddingLeft: 20 }}>
                        {visibleErrorKeys.map((key) => (
                            <li key={key}>
                                <button
                                    type="button"
                                    onClick={() => focusFirstInvalidField(formRef.current, [key])}
                                    style={{ background: "none", border: "none", padding: 0, color: "inherit", textDecoration: "underline", cursor: "pointer", font: "inherit" }}
                                >
                                    {state.allErrors[key]}
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            ) : null}
            {p.showProgress ? (
                <div>
                    <ProgressBar
                        value={progressFraction}
                        thickness="medium"
                        shape={p.progressBarShape}
                        color={progressColor}
                        aria-label="Questionnaire progress"
                        aria-valuetext={progressText}
                    />
                    <div style={{ fontSize: 12, opacity: 0.75, marginTop: 4 }}>{progressText}</div>
                </div>
            ) : null}
            {numberedShown.map((s, i) => {
                const idx = p.paged ? current : i;
                return (
                    <div key={stepKeys[idx]} ref={(el: HTMLDivElement | null) => (sectionRefs.current[stepKeys[idx]] = el)}>
                        {renderSection(s, p.def.columns ?? p.columns, 220, options, stepKeys[idx])}
                    </div>
                );
            })}
            <div style={{ display: "flex", gap: 8 }}>
                {p.paged && current > 0 ? (
                    <Button type="button" onClick={() => go(current - 1)}>
                        {p.backLabel}
                    </Button>
                ) : null}
                {p.paged && !isLast ? (
                    <Button type="submit" appearance="primary">
                        {p.nextLabel}
                    </Button>
                ) : p.showSubmit ? (
                    <Button type="submit" appearance="primary" disabled={p.disabled || p.readOnly}>
                        {p.submitLabel}
                    </Button>
                ) : null}
            </div>
        </form>
    );

    if (!p.showStepNav || steps.length === 0) return formEl;
    return (
        <div style={{ display: "flex", gap: 24, flexWrap: "wrap", alignItems: "flex-start" }}>
            {renderStepNav(steps, p.paged ? stepKeys[current] : undefined, p.disabled, selectStep)}
            {formEl}
        </div>
    );
}
