# Reference analysis: `microsoft/powercat-code-components`

Source: shallow clone of `microsoft/powercat-code-components` at commit `465ca08`. Short quotes
below are grounded in the actual files in that commit; link to the repo/Storybook for anything
longer.

## Repo layout observed

Top level is flat: one folder per control (`AutoWidthLabel/`, `Breadcrumb/`, `Calendar/`, `Card/`,
`CommandBar/`, `ContextMenu/`, `DetailsList/`, `DonutChart/`, `Elevation/`, `Facepile/`,
`FluentMessageBar/`, `GaugeChart/`, `HorizontalBarChart/`, `Icon/`, `KeyboardShortcuts/`,
`MaskedTextField/`, `ModernThemeGenerator/`, `Nav/`, `PeoplePicker/`, `Persona/`, `Picker/`,
`Pivot/`, `ProgressIndicator/`, `ResizableTextarea/`, `SearchBox/`, `Shimmer/`, `Spinner/`,
`StackedBarChart/`, `SubwayNav/`, `TagList/`, `ThemeGenerator/`), plus `build-scripts/`,
`Solution/`, `.github/workflows/`, `media/`, root `README.md`.

Each control folder (e.g. `DetailsList/`) is itself a full PCF project:

```
DetailsList/
  DetailsList.pcfproj
  pcfconfig.json
  package.json, package-lock.json      # per-control, own node_modules
  tsconfig.json, jest.config.js, .eslintrc.json, .prettierrc.json
  README.md, media/README/*.png,*.gif
  DetailsList/                          # inner folder = manifest root
    ControlManifest.Input.xml
    index.ts
    ManifestConstants.ts
    Component.types.ts, ContextExtended.ts
    Grid.tsx, Grid.styles.ts, GridCell.tsx, NoFields.tsx, DatasetArrayItem.ts
    css/DetailsList.css
    strings/DetailsList.1033.resx, strings/stringFormat.ts
    __mocks__/mock-context.ts, mock-parameters.ts, mock-datasets.ts
    __tests__/*.test.tsx, __tests__/__snapshots__/*.snap
```

This confirms the brief's assumed layout exactly, down to the double-nested `<Name>/<Name>/`
structure and the `__mocks__`/`__tests__` placement.

## Control manifest patterns

`control-type="virtual"` throughout. Two platform-library generations coexist:

- Most controls (DetailsList, DonutChart, …): `<platform-library name="React" version="16.14.0"/>`
  + `<platform-library name="Fluent" version="8.121.1"/>`.
- `Card` alone uses Fluent **v9**: `<platform-library name="Fluent" version="9.19.1"/>`, and
  declares `<feature-usage><uses-feature name="ExplicitCommonEvents" required="true"/></feature-usage>`
  to use `<common-event name="OnSelect" .../>` — confirms the brief's claim that `ExplicitCommonEvents`
  is required for common events.

Enum properties use `<value name="..." display-name-key="...">N</value>` children, e.g.
`DetailsList`'s `SelectionType` (`None=0, Single=1, Multiple=2`). `Card`'s enums use string values
instead of integers (`Size`: `"Small"|"Medium"|"Large"`), so both integer- and string-backed enums
are legal — the generator should support both.

`hidden="true"` is used for `TabIndex`/`Tooltip` on every UI control, exactly as the brief states,
e.g. (DonutChart): `<property name="TabIndex" hidden="true" display-name-key="NA" .../>`.
`<common-property name="Height" default-value="110" pfx-default-value="Self.AutoHeight"/>` on
`Card` matches the brief's "control reports its own height as an output" pattern — `Card` also
declares `<property name="AutoHeight" ... usage="output" of-type="Whole.None" />` for this.

## Dataset/metadata patterns

- **DetailsList**: two datasets, `records` (per-row `RecordKey`/`RecordCanSelect`/`RecordSelected`,
  all `usage="bound"`) and `columns` (28 `property-set`s: `ColDisplayName`, `ColName`, `ColWidth`,
  `ColCellType`, `ColHorizontalAlign`, `ColSortable`, `ColResizable`, `ColTagColorColumn`, etc. —
  far more than the brief's abbreviated list, confirming columns-as-metadata-dataset scales to
  dozens of per-column knobs).
- **DonutChart**: single `items` dataset with exactly `ItemKey` (text), `ItemLegend` (text),
  `ItemValue` (`Whole.None`), `ItemColor` (`TwoOptions`, not a color string — worth flagging: our
  charts should likely use a text/color-token property-set instead, since `TwoOptions` can't hold
  an arbitrary color).
- **Card**: `Items` dataset for its toolbar, each item `ItemDisplayName`/`ItemKey`/`ItemDisabled`/
  `ItemVisible`/`ItemIconName`/`ItemIconStyle`/`ItemAppearance`/`ItemTooltip`, and the dataset
  itself carries a `pfx-default-value` with an inline `Table(...)` Power Fx literal so a new Card
  on the canvas starts with sample toolbar data already populated.

## Theming pattern

Every styled control declares `<property name="Theme" of-type="Multiple" usage="input" .../>` (a
JSON-string "Multiple" property). Two dedicated generator controls exist:
- `ThemeGenerator` — not inspected in depth (kept for Fluent v8 themes).
- `ModernThemeGenerator` (constructor `ModernThemeGeneratorv8`) — a single-property, **output-only**
  control: `<property name="ModernV8Theme" of-type="Multiple" usage="output" required="true" />`,
  i.e. it emits a theme JSON blob for other controls to consume via their own `Theme` input. No
  dataset, no visible UI properties beyond the one output — it's a pure "theme token generator".

## Event/command pattern

Confirmed exactly as the brief describes, with `DetailsList/DetailsList/index.ts` as the concrete
example:
- `InputEvent` (`SingleLine.Text`, `usage="input"`) carries string commands parsed with
  `indexOf`/`substring`: `ClearSelection`, `SetSelection:<keys>`, `SetFocusOnRow<n>`,
  `SetFocusOnHeader`, `SetFocus`, `LoadNextPage`, `LoadPreviousPage` — all defined as constants in
  `ManifestConstants.ts`'s `InputEvents` object, not magic strings inline.
- Outputs `EventName`, `EventColumn`, `EventRowKey` are set on an `eventOutputs` object *before*
  `notifyOutputChanged()` is called, matching the brief's "set outputs first" rule.
- Sort has its own pair, `SortEventColumn`/`SortEventDirection` (an `Enum` output), rather than
  overloading `EventName` — worth a convention note for our `OnSort` events.
- `Card`'s `OnSelect` is a true manifest `<common-event>`, gated behind
  `ExplicitCommonEvents`, not an `InputEvent`/output pair — so the reference repo actually mixes
  both schemes depending on control age/generation. We should standardize on the common-event +
  output pattern for new (Fluent v9) controls and keep `InputEvent` only for imperative commands
  that have no natural "fired by the user" moment (focus, selection, paging).

## Testing/quality setup

`DetailsList/jest.config.js`: `preset: 'ts-jest'`, `testEnvironment: 'jsdom'`,
`snapshotSerializers: ['@fluentui/jest-serializer-merge-styles']` (needed because Fluent v8's
`mergeStyles` generates non-deterministic class names that must be normalized for snapshots —
directly relevant to our "story parity" DOM-comparison gate, section 8.4 of the brief). Coverage
thresholds are commented out in this particular config rather than enforced via `collectCoverage`
flags here; the 80% figure the brief cites should be verified per-control rather than assumed
repo-wide — treat as **UNVERIFIED at the repo-default level**, enforce it ourselves instead.

`__mocks__/mock-context.ts` hand-implements `ComponentFramework.Context<T>`: `mode` (`isVisible`,
`isControlDisabled`, `trackContainerResize: jest.fn()`, `setControlState: jest.fn()`), `client`,
and a canvas-specific `accessibility.assignedTabIndex` shim with a comment explaining canvas apps
assign a positive tab-index that must be mirrored in tests. This is exactly the kind of
boilerplate that section 3.3 of the brief wants centralized into `packages/core`'s test mocks
rather than re-implemented per control.

## Release/packaging

`build-scripts/version-stamp.js` is a plain **regex-based** string replacer (not an XML parser),
by its own admission — its header comment says `// TODO: rework to use xml parsing rather than
regex`. It does three `replace-in-file` passes: (1) manifest `version="x.y.z"` attributes,
negative-lookbehind-excluding the `resx`/`css`/`React`/`Fluent` version attributes so it doesn't
also bump platform-library versions; (2) `%VERSION%` placeholders in `.resx` files, appending
`-beta` when `beta` is passed; (3) `<Version>...</Version>` elements in the `.cdsproj` solution
file. `.github/workflows/create-release.yml` (Windows runner) calls this script via
`actions/github-script`, passing an explicit array of every control's manifest path
(`${GITHUB_WORKSPACE}/DetailsList/DetailsList`, …) — i.e. the control list is hard-coded in the
workflow YAML itself, which will not scale to 150+ controls and is one of the "problems to fix".

`Solution/Solution.cdsproj` is a `net462`-targeted MSBuild project using
`Microsoft.PowerApps.MSBuild.Solution` (`Version="1.*"`) with `SolutionPackageType=Both`
(builds managed + unmanaged) and `SolutionRootPath=src`; it has no explicit per-`.pcfproj`
references visible in the header — it packages whatever is under `src/` by file inclusion
(`<None Include="$(MSBuildThisFileDirectory)\**" Exclude="@(ExcludeDirectories)" />`), so the
actual link to each control's build output happens by copying/placing build artifacts under
`Solution/src` rather than MSBuild project references. (Not fully traced further — mark as
**partially verified**; worth a deeper read in Phase 1 before we design our own `solutions/*`.)

## Docs conventions

Root `README.md` has one big index table: columns `Code component | Type | Overview | Fluent UI |
Canvas apps | Custom pages | Model-driven apps | Power Apps Portal`, using ✅/⬜ (bold ✅ for
fully supported). Our root README (section 7 of the brief) should keep this shape but add a
`Parity %` and `Status` column, generated from `specs/`.

## Patterns we will reuse

- Double-nested `<Name>/<Name>/` folder with manifest root containing `index.ts`,
  `ManifestConstants.ts`, `strings/*.resx`, `__mocks__/`, `__tests__/`.
- `InputEvent` string-command convention with named constants in `ManifestConstants.ts`, outputs
  set before `notifyOutputChanged()`.
- Dataset + metadata-`property-set` pattern for repeating/column data (DetailsList `Columns`,
  Card `Items`).
- `Theme` (`Multiple`, JSON) input on every styled control, with a dedicated output-only theme
  generator control as the token source.
- `hidden="true"` common props (`TabIndex`, `Tooltip`), `common-property` `Height`/`Width`
  defaults, `pfx-default-value="Self.AutoHeight"` for self-reporting height.
- Jest + `ts-jest` + jsdom + Fluent snapshot serializer; hand-rolled `MockContext`/mock datasets
  centralizable into shared test helpers.
- `common-event` + `ExplicitCommonEvents` feature flag for controls that want a "true" Power Fx
  event rather than `InputEvent`/output polling (we'll standardize on this for new controls).

## Problems we will fix (cross-ref brief section 3)

1. **Hand-written manifests don't scale** — confirmed: every manifest, resx key, and
   `ManifestConstants.ts` enum here is hand-authored and kept in sync by eye; `Columns`' 28
   property-sets alone show how large a hand-maintained schema gets. → generate from
   `ComponentSpec`.
2. **Per-control `node_modules`/lockfile** — confirmed: each control folder has its own
   `package.json`/`package-lock.json`. → npm workspaces, shared `packages/core`.
3. **Duplicated plumbing** — confirmed: `MockContext`, the `InputEvent` parser, and the
   dataset-to-model mapping are each re-implemented per control rather than shared. → move into
   `packages/core`.
4. **Fluent v8 / mixed versions** — confirmed: only `Card` is on Fluent v9 (9.19.1); everything
   else is v8.121.1. Event scheme also differs between the v8 controls (`InputEvent`/output) and
   the v9 `Card` (`common-event`) — we need one scheme applied consistently across all controls,
   not inherited per-generation inconsistency.
5. **Hard-coded control list in CI** — the release workflow lists every manifest path literally
   in YAML; this is itself a scaling problem not explicitly named in the brief but observed here
   — our `tools/` generators should also emit the CI manifest-path list, not hand-maintain it.
6. **Output size** — not directly measured in this pass (no bundle present in a shallow clone
   without `npm install`/build); defer to our own Phase 0 spike (c)/(d) size measurements.
