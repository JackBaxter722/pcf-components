// Pure file-extension helpers, split out from fileTypeIcon.ts (ADR-0008) so a control that only
// needs these (e.g. to decide whether an attachment is an image) never pulls in
// @fluentui/react-file-type-icons just by sharing packages/core/formView.ts.

/** The file extension (no leading dot, lower-cased) from a file name, or undefined if it has none. */
export function extensionFromName(name: string | undefined): string | undefined {
    if (!name) return undefined;
    const dot = name.lastIndexOf(".");
    return dot > 0 && dot < name.length - 1 ? name.slice(dot + 1).toLowerCase() : undefined;
}

/**
 * The file extension from a URL's path, ignoring any query string or fragment and a leading
 * `data:` MIME type (a data URL carries no file name, so this returns undefined for one).
 */
export function extensionFromUrl(url: string): string | undefined {
    if (url.startsWith("data:")) return undefined;
    const path = url.split(/[?#]/)[0];
    return extensionFromName(path);
}
