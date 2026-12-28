// Branded Office/SharePoint-style file type icons (Word blue, Excel green, PDF red, folder,
// zip, generic, ...), per ADR-0008. `getFileTypeIconAsUrl` is pure string/mapping logic; calling
// it (and rendering the result as a plain <img>) avoids this package's own `initializeFileTypeIcons`/
// `registerIcons` path, which is the only part that pulls in `@fluentui/style-utilities`.
//
// Only import this module from a control that actually renders a file-type icon (Export,
// Questionnaire). packages/core/formView.ts, shared with Form, does NOT import this module —
// see ./fileExtension.ts and FieldRenderOptions.fileTypeIcon — so Form's bundle never pays this
// package's size cost unless it opts in too.
import * as React from "react";
import { getFileTypeIconAsUrl } from "@fluentui/react-file-type-icons";

export type FileTypeIconSize = 16 | 20 | 24 | 32 | 40 | 48 | 64 | 96;

export interface FileTypeIconProps {
    /** File extension, e.g. "docx" or "pdf". Falls back to the generic-file icon when omitted/unknown. */
    extension?: string;
    size?: FileTypeIconSize;
    className?: string;
}

/** A branded file type icon (plain `<img>`, loaded from Microsoft's CDN at render time). */
export function fileTypeIconElement({ extension, size = 20, className }: FileTypeIconProps): React.ReactElement {
    const src = getFileTypeIconAsUrl({ extension, size }) ?? getFileTypeIconAsUrl({ type: 3 /* FileIconType.genericFile */, size });
    return React.createElement("img", { src, alt: "", width: size, height: size, className });
}
