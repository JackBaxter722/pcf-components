# ADR-0007: Plant-app control set decisions

Status: accepted (runtime behaviour in a real Power Apps host is UNVERIFIED)

## Decisions

1. **No standalone Field control.** PCF has no children slot, so a generic labelled wrapper
   cannot wrap arbitrary content. Field is composed into every field control through
   `packages/core/field.ts` (Label, Hint, Required, ValidationState, ValidationMessage, Orientation).
2. **List not built.** react-list only adds selection and keyboard navigation; its ListItem
   children are free-form (not expressible in PCF) and a dataset row list is what DataGrid
   already provides.
3. **Tree uses FlatTree** (`useHeadlessFlatTree_unstable`), which maps directly to
   `ItemParentKey`. The hook is `_unstable`; the platform version is pinned.
4. **Size outputs.** Every control reports `AutoWidth`/`AutoHeight` (injected by
   `tools/generate.mjs`; opt out with `reportsSize: false`) and fills the allocated width via
   `core/size.ts`.
5. **Size budgets apply to production bundles** (`npm run build:prod`, then `report:size`):
   none 25 KiB, icons 500 KiB, bundled-fluent 2048 KiB, charts 1024 KiB.
   Measured: TeachingPopover 431 KiB, charts ~0.7 MiB. Dev builds are far larger
   (charts ~4.1 MiB, TeachingPopover 3.55 MiB) and are not budgeted.
6. **Bundled controls** (Nav, TeachingPopover, PeoplePicker, DatePicker, charts) need
   components newer than the 9.46.2 platform library and ship their own Fluent copy inside
   their own FluentProvider (webLightTheme). Host theme changes do not reach them (verified in
   jsdom for charts only).

## ADR-0004 spike result
The 3.69 MiB DonutChart figure was a dev-mode number; a minimal LineChart is ~693 KiB in
production. Enabling `pcfReactPlatformLibraries` would externalise react-dom (~576 KiB) but
whether the platform supplies `ReactDOMv16` at runtime is UNVERIFIED, so react-dom stays bundled.

## Caveats
- fluent2.microsoft.design and the Storybook were unreachable; Fluent 2 guidance was not
  consulted. Installed `.d.ts` files were the source of truth (see each spec's `parityNotes`).
- Hamburger/icon alignment in Nav was derived from CSS values, not a browser.
