export interface ShowRequest {
    intent: string;
    title: string;
    body: string;
    timeout: number | undefined;
    toastId: string | undefined;
}

/** Splits on unescaped `|`; `\|` is a literal pipe and `\\` a literal backslash. */
export function splitFields(arg: string): string[] {
    const fields: string[] = [""];
    for (let i = 0; i < arg.length; i++) {
        const ch = arg[i];
        const next = arg[i + 1];
        if (ch === "\\" && (next === "|" || next === "\\")) {
            fields[fields.length - 1] += next;
            i++;
        } else if (ch === "|") {
            fields.push("");
        } else {
            fields[fields.length - 1] += ch;
        }
    }
    return fields;
}

/** Parses `<intent>|<title>|<body>[|<timeoutMs>[|<toastId>]]`; undefined when title and body are both empty. */
export function parseShow(arg: string): ShowRequest | undefined {
    const [intent = "", title = "", body = "", timeoutRaw = "", toastId = ""] = splitFields(arg);
    if (title.trim() === "" && body.trim() === "") return undefined;
    const timeout = timeoutRaw.trim() === "" ? NaN : Number(timeoutRaw);
    return {
        intent: intent.trim().toLowerCase(),
        title,
        body,
        timeout: Number.isFinite(timeout) ? timeout : undefined,
        toastId: toastId.trim() === "" ? undefined : toastId.trim(),
    };
}
