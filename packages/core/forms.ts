// Pure (React-free) engine shared by the Form and Questionnaire controls: definition parsing,
// condition evaluation, defaults, validation and pruning of hidden answers.

export type FieldType =
    | "text"
    | "email"
    | "phone"
    | "url"
    | "password"
    | "textarea"
    | "number"
    | "spin"
    | "slider"
    | "dropdown"
    | "combobox"
    | "radio"
    | "checkbox"
    | "checkboxGroup"
    | "switch"
    | "date"
    | "time"
    | "datetime"
    | "rating"
    | "yesno";

export type FormValue = string | number | boolean | string[] | null | undefined;
export type FormValues = Record<string, FormValue>;

export interface FieldOption {
    value: string;
    label?: string;
    disabled?: boolean;
}

export type ConditionOp =
    | "eq"
    | "neq"
    | "in"
    | "notIn"
    | "gt"
    | "gte"
    | "lt"
    | "lte"
    | "empty"
    | "notEmpty"
    | "contains"
    | "truthy"
    | "falsy";

export interface LeafCondition {
    field: string;
    op?: ConditionOp;
    value?: unknown;
}

export type Condition =
    | LeafCondition
    | { all: Condition[] }
    | { any: Condition[] }
    | { not: Condition };

// Per-question image attachment: shows a non-removable thumbnail once an image exists.
export interface AttachmentDef {
    label?: string;
    accept?: string;
}

export interface FieldDef {
    key: string;
    type?: FieldType;
    label?: string;
    hint?: string;
    placeholder?: string;
    required?: boolean;
    disabled?: boolean;
    readOnly?: boolean;
    defaultValue?: FormValue;
    options?: Array<FieldOption | string>;
    min?: number;
    max?: number;
    step?: number;
    rows?: number;
    minLength?: number;
    maxLength?: number;
    // checkboxGroup only: minimum/maximum number of options that must be selected.
    minItems?: number;
    maxItems?: number;
    pattern?: string;
    patternMessage?: string;
    // 1-3 columns of the form grid; >= column count (or "full") spans the whole row.
    span?: number | "full";
    visibleWhen?: Condition;
    requiredWhen?: Condition;
    disabledWhen?: Condition;
    attachment?: boolean | AttachmentDef;
}

export interface SectionDef {
    key?: string;
    title?: string;
    description?: string;
    columns?: 1 | 2 | 3;
    visibleWhen?: Condition;
    fields: FieldDef[];
}

export interface FormDef {
    columns?: 1 | 2 | 3;
    title?: string;
    description?: string;
    sections: SectionDef[];
}

export type FormErrors = Record<string, string>;

const FIELD_TYPES: ReadonlySet<string> = new Set<FieldType>([
    "text",
    "email",
    "phone",
    "url",
    "password",
    "textarea",
    "number",
    "spin",
    "slider",
    "dropdown",
    "combobox",
    "radio",
    "checkbox",
    "checkboxGroup",
    "switch",
    "date",
    "time",
    "datetime",
    "rating",
    "yesno",
]);

export function fieldType(f: FieldDef): FieldType {
    return f.type && FIELD_TYPES.has(f.type) ? f.type : "text";
}

export function normalizeOptions(f: FieldDef): FieldOption[] {
    return (f.options ?? []).map((o) =>
        typeof o === "string" ? { value: o, label: o } : { ...o, label: o.label ?? o.value },
    );
}

export function parseJson<T>(raw: string | null | undefined, fallback: T): T {
    if (!raw || !raw.trim()) return fallback;
    try {
        const parsed: unknown = JSON.parse(raw);
        return (parsed ?? fallback) as T;
    } catch {
        return fallback;
    }
}

// Accepts { sections: [...] }, { fields: [...] }, a bare field array, or (for questionnaires)
// { questions: [...] }. Drops fields without a key and de-duplicates keys (first wins).
export function parseFormDef(raw: string | null | undefined): FormDef {
    const parsed = parseJson<unknown>(raw, null);
    const seen = new Set<string>();
    const cleanFields = (fields: unknown): FieldDef[] =>
        (Array.isArray(fields) ? (fields as FieldDef[]) : []).filter((f) => {
            if (!f || typeof f.key !== "string" || !f.key || seen.has(f.key)) return false;
            seen.add(f.key);
            return true;
        });
    const cleanColumns = (c: unknown): 1 | 2 | 3 | undefined => (c === 1 || c === 2 || c === 3 ? c : undefined);

    if (Array.isArray(parsed)) return { sections: [{ fields: cleanFields(parsed) }] };
    if (!parsed || typeof parsed !== "object") return { sections: [] };
    const obj = parsed as Partial<FormDef> & { fields?: unknown; questions?: unknown };
    const sections = Array.isArray(obj.sections)
        ? obj.sections.map((s) => ({
              ...s,
              columns: cleanColumns(s.columns),
              fields: cleanFields(s.fields ?? (s as { questions?: unknown }).questions),
          }))
        : [{ fields: cleanFields(obj.fields ?? obj.questions) }];
    return { ...obj, columns: cleanColumns(obj.columns), sections };
}

export function isEmpty(v: FormValue): boolean {
    return v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);
}

function toNumber(v: unknown): number {
    return typeof v === "number" ? v : v === "" || v === null || v === undefined ? NaN : Number(v);
}

function evalLeaf(c: LeafCondition, values: FormValues): boolean {
    const actual = values[c.field];
    const op = c.op ?? "eq";
    const expected = c.value;
    const asList = (v: FormValue): string[] => (Array.isArray(v) ? v : isEmpty(v) ? [] : [String(v)]);
    switch (op) {
        case "eq":
            return Array.isArray(actual)
                ? actual.length === 1 && actual[0] === String(expected)
                : String(actual ?? "") === String(expected ?? "");
        case "neq":
            return !evalLeaf({ ...c, op: "eq" }, values);
        case "in": {
            const list = (Array.isArray(expected) ? expected : [expected]).map(String);
            return asList(actual).some((a) => list.includes(a));
        }
        case "notIn":
            return !evalLeaf({ ...c, op: "in" }, values);
        case "contains":
            return Array.isArray(actual)
                ? actual.includes(String(expected))
                : String(actual ?? "").toLowerCase().includes(String(expected ?? "").toLowerCase());
        case "gt":
            return toNumber(actual) > toNumber(expected);
        case "gte":
            return toNumber(actual) >= toNumber(expected);
        case "lt":
            return toNumber(actual) < toNumber(expected);
        case "lte":
            return toNumber(actual) <= toNumber(expected);
        case "empty":
            return isEmpty(actual);
        case "notEmpty":
            return !isEmpty(actual);
        case "truthy":
            return actual === true || actual === "true" || (typeof actual === "number" && actual !== 0);
        case "falsy":
            return !evalLeaf({ ...c, op: "truthy" }, values);
        default:
            return false;
    }
}

// An absent condition is "true"; an unrecognised shape is treated as "true" so a typo in a
// definition never silently hides a field.
export function evalCondition(c: Condition | undefined, values: FormValues): boolean {
    if (!c) return true;
    if ("all" in c) return c.all.every((x) => evalCondition(x, values));
    if ("any" in c) return c.any.some((x) => evalCondition(x, values));
    if ("not" in c) return !evalCondition(c.not, values);
    if ("field" in c) return evalLeaf(c, values);
    return true;
}

export function visibleSections(def: FormDef, values: FormValues): SectionDef[] {
    return def.sections
        .filter((s) => evalCondition(s.visibleWhen, values))
        .map((s) => ({ ...s, fields: s.fields.filter((f) => evalCondition(f.visibleWhen, values)) }))
        .filter((s) => s.fields.length > 0);
}

export function visibleFields(def: FormDef, values: FormValues): FieldDef[] {
    return visibleSections(def, values).flatMap((s) => s.fields);
}

export function isRequired(f: FieldDef, values: FormValues): boolean {
    return f.requiredWhen ? evalCondition(f.requiredWhen, values) : f.required === true;
}

export function isFieldDisabled(f: FieldDef, values: FormValues): boolean {
    return f.disabledWhen ? evalCondition(f.disabledWhen, values) : f.disabled === true;
}

export function defaultValues(def: FormDef): FormValues {
    const out: FormValues = {};
    for (const s of def.sections) {
        for (const f of s.fields) {
            if (f.defaultValue !== undefined) out[f.key] = f.defaultValue;
            else if (fieldType(f) === "checkboxGroup") out[f.key] = [];
            else if (fieldType(f) === "checkbox" || fieldType(f) === "switch") out[f.key] = false;
        }
    }
    return out;
}

// Drops answers for fields that are currently hidden so stale answers from a previous branch
// are never submitted. Keys unknown to the definition are kept.
export function pruneHidden(def: FormDef, values: FormValues): FormValues {
    const visible = new Set(visibleFields(def, values).map((f) => f.key));
    const known = new Set(def.sections.flatMap((s) => s.fields.map((f) => f.key)));
    const out: FormValues = {};
    for (const [k, v] of Object.entries(values)) {
        if (!known.has(k) || visible.has(k)) out[k] = v;
    }
    return out;
}

export function validateField(f: FieldDef, values: FormValues): string | undefined {
    const v = values[f.key];
    const type = fieldType(f);
    const label = f.label ?? f.key;
    const unchecked = (type === "checkbox" || type === "switch") && v !== true;
    if (isRequired(f, values) && (isEmpty(v) || unchecked)) return `${label} is required`;
    if (type === "checkboxGroup") {
        const selected = Array.isArray(v) ? v : [];
        if (f.minItems !== undefined && selected.length < f.minItems) return `${label}: choose at least ${f.minItems}`;
        if (f.maxItems !== undefined && selected.length > f.maxItems) return `${label}: choose at most ${f.maxItems}`;
        return undefined;
    }
    if (isEmpty(v)) return undefined;

    if (typeof v === "string") {
        if (f.minLength !== undefined && v.length < f.minLength) return `${label} must be at least ${f.minLength} characters`;
        if (f.maxLength !== undefined && v.length > f.maxLength) return `${label} must be at most ${f.maxLength} characters`;
        if (type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)) return `${label} must be a valid email`;
        if (type === "url" && !/^https?:\/\/\S+$/i.test(v)) return `${label} must be a valid URL`;
        if (f.pattern) {
            try {
                if (!new RegExp(f.pattern).test(v)) return f.patternMessage ?? `${label} is not in the expected format`;
            } catch {
                // An invalid pattern in the definition is ignored rather than blocking submit.
            }
        }
    }
    if (type === "number" || type === "spin" || type === "slider" || type === "rating") {
        const n = toNumber(v);
        if (Number.isNaN(n)) return `${label} must be a number`;
        if (f.min !== undefined && n < f.min) return `${label} must be at least ${f.min}`;
        if (f.max !== undefined && n > f.max) return `${label} must be at most ${f.max}`;
    }
    return undefined;
}

// Validates visible fields only; hidden fields can never block submission.
export function validateForm(def: FormDef, values: FormValues): FormErrors {
    const errors: FormErrors = {};
    for (const f of visibleFields(def, values)) {
        const message = validateField(f, values);
        if (message) errors[f.key] = message;
    }
    return errors;
}

export function answeredProgress(def: FormDef, values: FormValues): { answered: number; total: number } {
    const fields = visibleFields(def, values);
    const answered = fields.filter((f) => {
        const v = values[f.key];
        return !isEmpty(v) && !((fieldType(f) === "checkbox" || fieldType(f) === "switch") && v === false);
    }).length;
    return { answered, total: fields.length };
}

export type StepStatus = "notStarted" | "inProgress" | "complete" | "error";

// error: a visible validation message exists in the step; complete: answered and fully valid
// (including required-but-hidden-from-view fields); inProgress: answered but not yet valid;
// notStarted: nothing answered.
export function sectionStatus(section: SectionDef, values: FormValues, allErrors: FormErrors, shownErrors: FormErrors): StepStatus {
    const keys = section.fields.map((f) => f.key);
    if (keys.some((k) => shownErrors[k])) return "error";
    const answered = section.fields.some((f) => {
        const v = values[f.key];
        return !isEmpty(v) && !((fieldType(f) === "checkbox" || fieldType(f) === "switch") && v === false);
    });
    if (!answered) return "notStarted";
    return keys.some((k) => allErrors[k]) ? "inProgress" : "complete";
}
