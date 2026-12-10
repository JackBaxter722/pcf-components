# Copilot package support notice

This covers every `@fluentui-copilot/*` package this repo's inventory (`inventory/copilot-exports/`)
lists as a candidate for a future Copilot control family. **Read this before writing or shipping
any Copilot control** — brief section 4.3 requires every Copilot control to be marked
experimental, and this doc plus ADR-0004 together are the "stop and ask the user" gate before
Phase 5 starts.

## 1. These packages are published as internal-only by Microsoft

Checked directly against the live npm registry (package READMEs, fetched 2026-12-10, not
inferred from the brief or from memory). The banner below appears verbatim, or with
materially identical wording, at the top of the README for every `@fluentui-copilot/*` package
checked:

> **For internal use only. External use is not supported at this time.**

Confirmed on:
- `@fluentui-copilot/react-copilot-theme` (checked at `0.1.11`)
- `@fluentui-copilot/react-provider` (checked at `0.12.7`)
- `@fluentui-copilot/flair` (checked at `0.5.1` — see the stronger warning below)

This is boilerplate across the whole `@fluentui-copilot` npm scope, not a one-off note on a single
package. Treat every package under that scope as carrying this banner unless a specific package's
README is re-checked and says otherwise.

## 2. `flair` is explicitly not production-ready

`@fluentui-copilot/flair`'s README goes further than the generic internal-use banner:

> **These are not production-ready components and should never be used in product.** This space
> is useful for testing new components whose APIs might change before final release.

This is Microsoft's own, current wording — not a inference from the package name. Any control
family built on `flair` is out of scope for this repo unless Microsoft changes that status and
this doc is re-checked and updated.

## 3. Peer-dependency conflict with the platform Fluent pin is real and current

`react-copilot-theme@0.1.11` and `react-provider@0.12.7` both declare a peer dependency of
`"@fluentui/react-components": ">=9.69.0 <10.0.0"` in their published npm registry metadata. This
matches, and is now doubly confirmed by, the `npm install` conflict ADR-0004 already reproduced
empirically against our 9.46.2 platform-library pin (`npm ERESOLVE`). There is no version of these
two packages compatible with the platform-library-pinned Fluent version this repo's other
controls use. This is why ADR-0004 concludes any Copilot control must bundle its own private,
isolated Fluent/React instance (`fluentDelivery: "bundled-private"` in the `ComponentSpec`
schema) rather than share the platform library.

## 4. What this means for this repo

1. **No Copilot control ships in this repo without the user's explicit, separate go-ahead**, given
   after reading this notice and ADR-0004 — per brief section 4.3. This is not a decision the
   generator or any future phase makes unilaterally.
2. If and when a Copilot control is built anyway (e.g. for an internal demo, explicitly scoped and
   approved), its manifest, README, and any Storybook-style preview must carry a visible
   "experimental / unsupported by Microsoft outside internal use" label, and its control-type
   should avoid implying general availability.
3. `flair`-based controls are not to be built at all under current Microsoft guidance — not even
   behind an experimental label — until Microsoft's own README changes.
4. Re-check this notice's npm findings before Phase 5 actually starts: internal-use banners and
   peer-dependency ranges can change between this notice's write date and whenever Phase 5 is
   greenlit. Do not treat this document as a permanent fact once it is more than a few months old.

## Sources

Fetched directly (not from search-result snippets) on 2026-12-10:
- `https://npmjs.com/package/@fluentui-copilot/flair`
- `https://npmjs.com/package/@fluentui-copilot/react-copilot-theme`
- `https://npmjs.com/package/@fluentui-copilot/react-provider`
- npm registry JSON metadata for `react-copilot-theme@0.1.11` and `react-provider@0.12.7`
  (`peerDependencies.@fluentui/react-components`)
