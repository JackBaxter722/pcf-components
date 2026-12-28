# ADR-0008: Branded file-type icons (Export, Questionnaire attachments)

Status: Accepted
Date: 2026-12-28

## Context

User request: incorporate Fluent's "File Type Icons" (storybooks.fluentui.dev "Fluent System
Icons > File Type Icons Overview") wherever this repo's controls show icons. That Storybook page
turned out to document a package from a different Fluent generation than the rest of this repo:
`@fluentui/react-file-type-icons` (currently 8.18.4, actively published), which depends on
`@fluentui/style-utilities` — Fabric v8's CSS-in-JS engine, not the v9 `@fluentui/react-components`
+ Griffel stack every other control in this repo is built on (ADR-0002). It is a different family
from this repo's curated `@fluentui/react-icons` v9 registry (ADR-0003, `packages/core/icons.ts`):
these are branded, colored, SharePoint/Office-style glyphs (blue Word, green Excel, red PDF,
folder, archive, generic file, ...), not single-color outline icons.

Only two controls actually show file/document-type icons in a way this set would improve:
- **Export**: its button currently has no icon, just a text label per format (xlsx/docx/pdf/pptx).
- **Questionnaire**: its shared attachment renderer (`packages/core/formView.ts`, also used by
  Form, though Form does not currently expose the `Attachment` field option) shows a generic
  "File attached" text chip for any non-image attachment.

## What we verified

- `getFileTypeIconAsUrl(options)`: pure string/mapping logic that returns a CDN URL
  (`https://res-1.cdn.office.net/.../assets/item-types/<size>/<type>.svg`, confirmed by reading
  the installed package's source) for a file extension or `FileIconType`. No React component, no
  Fabric `<Icon>`, and (critically) **no call to `registerIcons`** — the only part of this
  package that imports `@fluentui/style-utilities`.
- Measured real cost with a throwaway build (same methodology as ADR-0003): importing and calling
  `getFileTypeIconAsUrl` (nothing else from the package) adds **~288 KiB** to a dev-mode
  `bundle.js`, because `getFileTypeIconAsUrl`'s own module re-exports `DEFAULT_BASE_URL` from
  `initializeFileTypeIcons.js`, which has a module-scope `import { registerIcons } from
  '@fluentui/style-utilities'` — that import is not eliminated by webpack's tree-shaking here, so
  `@fluentui/style-utilities` (and its own dependency chain) still ends up in the bundle even
  though `registerIcons` itself is never called. This is a one-time cost (not per-icon/per-chunk,
  unlike ADR-0003's `@fluentui/react-icons` finding): every extension/type resolves through the
  same already-bundled function.
- `npm audit` on a scratch install found zero vulnerabilities attributable to
  `@fluentui/react-file-type-icons` or its own direct dependencies (`@fluentui/set-version`,
  `@fluentui/style-utilities`, `tslib`); all flagged advisories in the affected packages were
  pre-existing and unrelated (jspdf/dompurify, pcf-scripts' applicationinsights chain).
- No dedicated icon-font or `Color`-variant equivalent exists in the already-installed
  `@fluentui/react-icons` v9 for Office/SharePoint file-type branding (checked the installed
  `sizedIcons`/icon-font JSON files directly: `DocumentPdf*Regular` exists but is single-color
  outline, and no Word/Excel/PowerPoint-specific icon exists at all in that package).

## Decision

1. **Use the real `@fluentui/react-file-type-icons` package**, via a new shared helper,
   `packages/core/fileTypeIcon.ts` (`fileTypeIconElement({ extension, size })`), which calls only
   `getFileTypeIconAsUrl` and renders a plain `<img>` — never `initializeFileTypeIcons`/Fabric's
   `<Icon>` component, so no Fabric v8 UI or theming ever touches the page, only an `<img src>`.
2. **Apply it in exactly two controls** — the only places this repo currently renders a
   file/document icon: Export (per-format icon on its download button) and Questionnaire's shared
   attachment chip (`packages/core/formView.ts`, so Form inherits it automatically once/if it ever
   turns on the `Attachment` field option).
3. **Operational tradeoff, accepted and documented, not hidden:** these icons load from a
   Microsoft-hosted CDN at render time — unlike every other icon in this repo (bundled,
   fully offline). A control using this helper will show a missing/broken image if the Dataverse
   environment's network policy blocks that CDN. This is inherent to how the real branded icon
   set is distributed; there is no offline/bundled equivalent without downloading and shipping
   the actual PNG/SVG assets ourselves, which was out of scope here.
4. **Size-budget consequence:** Export already has its own 6144 KiB `export` tier (`sizeTier`)
   for its bundled exceljs/docx/jspdf/pptxgenjs dependencies — the ~288 KiB addition fits with
   large headroom, no tier change needed. Questionnaire is moved from `icons` (500 KiB,
   ADR-0003's `@fluentui/react-icons` tier) to a new `icons-and-file-types` tier (`tools/size-report.mjs`),
   budgeted at 900 KiB (500 KiB icons headroom + ~300 KiB measured file-type-icons cost +
   headroom), since it now pays both taxes.

## Consequences

- Any future control that wants a file/document-type icon should reuse
  `packages/core/fileTypeIcon.ts` rather than reintroducing the dependency separately, and should
  declare the `icons-and-file-types` tier (or a new one, if it also already pays the `icons` or
  `charts` tax) in its spec's `sizeTier`.
- If this CDN dependency becomes a real deployment blocker for a locked-down Dataverse
  environment, revisit: either bundle the actual icon assets (real size/maintenance cost) or fall
  back to the generic `@fluentui/react-icons` v9 `Document`/`DocumentPdf`/`Folder` glyphs already
  in `packages/core/icons.ts` for that environment.
