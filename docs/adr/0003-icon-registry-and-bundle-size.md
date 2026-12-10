# ADR-0003: Icon registry design and bundle-size impact

Status: Accepted (design), budget numbers provisional
Date: 2026-12-10

## Context

`@fluentui/react-icons` is not a platform library (section 6). The brief requires an icon
registry rather than importing the whole package per control, and a measured size impact.

## What we tested (in the scratch `Button` control, `pcf-scripts build`, production-equivalent)

- Baseline control (no icons): **7.59 KiB** `bundle.js`.
- Added a single named icon import, `import { AddCircle20Regular } from
  '@fluentui/react-icons'`: build **failed** with
  `Module not found: Can't resolve 'react/jsx-runtime'` from
  `@griffel/react/src/RendererContext.js`. Root cause, verified by reading the real
  `package.json`s: `@griffel/react` declares `"type": "module"` and its `"module"` entry point
  (`./src/index.js`, which webpack's default `mainFields` prefers) imports `react/jsx-runtime`
  without an extension. Webpack 5 treats that file as a fully-specified ES module and refuses the
  extensionless import — this is a real publishing quirk in `@griffel/react`, not something we
  misconfigured.
- **Fix (verified working):** PCF's `pcf-scripts` supports a project-root `featureconfig.json`
  with `"pcfAllowCustomWebpack": "on"` plus a sibling `webpack.config.js` that gets merged into
  the build (confirmed in `node_modules/pcf-scripts/webpackConfig.js` and in Microsoft's
  "Dependent Libraries" docs, which document this exact feature-flag pair for a different
  purpose). We added:
  ```js
  module.exports = {
    module: { rules: [{ test: /\.m?js$/, resolve: { fullySpecified: false } }] },
  };
  ```
  Rebuild succeeded. **One single icon import now costs 457 KiB** of `bundle.js` (vs. 7.59 KiB
  baseline), broken down by webpack's own stats as:
  - `@fluentui/react-icons/lib/*`: 216 KiB (9 modules — `@fluentui/react-icons` groups many
    icons together into `sizedIcons/chunk-N.js` files rather than one file per icon, so a single
    named import still pulls in a whole chunk's worth of sibling icons; webpack's tree-shaking
    cannot split within a chunk file)
  - `@griffel/react` + `@griffel/core`: 54.5 KiB (griffel is **not** shared with the platform's
    own Fluent/griffel instance — platform libraries only externalize `react` and
    `@fluentui/react-components`, not `@griffel/*` — so every control that imports an icon
    bundles its own full copy of griffel's CSS-in-JS runtime)
  - `stylis` (griffel's CSS parser dependency): 26.8 KiB
  - the rest is React JSX runtime glue, already small since `react` itself is externalized.

## Decision

1. **Never import from the `@fluentui/react-icons` package root in a control that doesn't
   genuinely need icons rendered as live, theme-aware Fluent icon components.** The 450 KiB+ tax
   (griffel + stylis + a chunk's worth of sibling icons) is paid once per control that imports
   even one icon, and does not shrink further via plain named-import tree-shaking because of how
   the package groups icons into chunks.
2. **Icon registry, generated** (`packages/core/icons`): a generated map of
   `{ iconName: () => Promise<IconComponent> | IconComponent }`. Because PCF's webpack output
   must stay a single `bundle.js` (the platform loads exactly one file per control; we did not
   find, and the docs do not describe, chunked/multi-file control output), a **true runtime
   `import()`-based lazy load is not viable** for PCF the way it would be in a normal SPA — any
   dynamic `import()` webpack treats as a candidate for a separate chunk file, which the
   packaging pipeline does not deploy. The registry's "lazy" factory is therefore a *build-time*
   subset selector, not a runtime code-splitter: each `ComponentSpec` declares the closed list of
   icon names it actually uses (derived from the Storybook story's `argTypes`/default icon props,
   never a guess), and the generator emits static named imports for exactly that list — nothing
   else from `@fluentui/react-icons` enters that control's bundle.
3. **`Image` fallback stays the first-class option**, not a last resort, for any slot prop that
   only needs a static glyph (most `contentBefore`/`contentAfter`/`icon` slots in the Storybook
   argTypes default to a fixed icon name, not a user-chosen one) — this avoids the griffel/stylis
   tax entirely for controls where the icon is decorative and non-themable needs are acceptable.
4. **Required generator fix, repo-wide:** every control package ships a
   `featureconfig.json` (`{ "pcfAllowCustomWebpack": "on" }`) and a `webpack.config.js` with the
   `fullySpecified: false` rule above as a template file from `packages/core`, applied by the
   generator to any control whose spec references at least one Fluent icon. Controls with zero
   icon usage keep the CLI's default webpack behavior (no need to pay for the custom-webpack
   feature at all).
5. **Size budget (provisional, to be finalized once ADR-0004's charts/Copilot numbers exist):**
   - A control with **zero** bundled (non-platform-library) dependencies: budget **15 KiB**
     (measured baseline 7.59 KiB + headroom).
   - A control that imports **1–3** Fluent icons (first icon pays the griffel/stylis tax once;
     each additional icon from a *different* chunk adds roughly its own chunk size, from a
     different chunk already imported adds ~0): budget **500 KiB**, matching the measured 457 KiB
     single-icon cost plus headroom. This must be re-measured with a real multi-icon control once
     more controls exist — the chunk-sharing behavior across 2+ icons from different chunks is
     not yet verified.
   - Charts/Copilot controls: separate budget, pending ADR-0004.

## Consequences

- `tools/size-report.mjs` (section 8 gate 5) must read each built control's `bundle.js` and flag
  against the tier its spec declares (`none` / `icons` / `charts` / `copilot`), not a single
  flat number.
- Flag for Phase 1: investigate whether griffel/stylis can be shared **across controls in the
  same app session** via the manifest's `<library>`/dependent-library mechanism (the same
  feature flag pair used above), so that N icon-using controls in one app pay the 450 KiB tax
  once, not N times. Not verified in this spike — it requires a multi-control test app, deferred
  to Phase 1's three-control review.
