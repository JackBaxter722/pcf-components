// Date-only helpers. A "date-only" value is a calendar day carried as a Date at LOCAL midnight and read
// with local getters only; UTC conversions (toISOString/Date.UTC) would shift the day for users west of UTC.

export type DateFormat = "iso" | "day-month-year" | "month-day-year" | "locale";

export function toDateOnly(value: Date | null | undefined): Date | null {
    if (!value || Number.isNaN(value.getTime())) return null;
    return new Date(value.getFullYear(), value.getMonth(), value.getDate());
}

function pad(n: number, width = 2): string {
    return String(n).padStart(width, "0");
}

export function toIso(value: Date | null | undefined): string {
    const d = toDateOnly(value);
    return d ? `${pad(d.getFullYear(), 4)}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}` : "";
}

function fromParts(year: number, month: number, day: number): Date | null {
    const d = new Date(year, month - 1, day);
    d.setFullYear(year);
    return d.getFullYear() === year && d.getMonth() === month - 1 && d.getDate() === day ? d : null;
}

export function parseIso(text: string): Date | null {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(text.trim());
    return m ? fromParts(Number(m[1]), Number(m[2]), Number(m[3])) : null;
}

export function formatDate(format: DateFormat, value: Date | null | undefined): string {
    const d = toDateOnly(value);
    if (!d) return "";
    switch (format) {
        case "day-month-year":
            return `${pad(d.getDate())}/${pad(d.getMonth() + 1)}/${pad(d.getFullYear(), 4)}`;
        case "month-day-year":
            return `${pad(d.getMonth() + 1)}/${pad(d.getDate())}/${pad(d.getFullYear(), 4)}`;
        case "locale":
            return d.toLocaleDateString();
        default:
            return toIso(d);
    }
}

/** Strict: malformed text and impossible days (31/02) return null so DatePicker reports 'invalid-input'. */
export function parseDate(format: DateFormat, text: string): Date | null {
    const trimmed = text.trim();
    if (trimmed === "") return null;
    if (format === "iso") return parseIso(trimmed);
    if (format === "locale") {
        const parsed = new Date(Date.parse(trimmed));
        return toDateOnly(parsed);
    }
    const m = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(trimmed);
    if (!m) return null;
    return format === "day-month-year" ? fromParts(Number(m[3]), Number(m[2]), Number(m[1])) : fromParts(Number(m[3]), Number(m[1]), Number(m[2]));
}
