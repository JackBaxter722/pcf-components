# ADR-0002: Platform-library Fluent version, and what that means for Preview/Compat components

Status: Accepted
Date: 2026-12-10

## Context

Section 1 and section 4 require us to check, against live sources, what the current documented
`platform-library` version ceiling for Fluent actually is, and which components from the brief's
inventory (section 4.1 risk list: `TagPicker`, `Rating`, `Carousel`, `TeachingPopover`, plus
Preview/Compat families, charts, Copilot) can realistically ship as **platform-library** controls
(sharing the host's React/Fluent instance) versus needing a **bundled** Fluent dependency.

## What we verified

**Documented ceiling (Microsoft Learn, "React controls and platform libraries", fetched live):**

| Platform library | npm package | Allowed version range (manifest) | Version actually loaded at runtime |
|---|---|---|---|
| React | `react` | `16.14.0` | 17.0.2 (model-driven), 16.14.0 (canvas) |
| Fluent 8 | `@fluentui/react` | `8.29.0` or `8.121.1` | same |
| Fluent 9 | `@fluentui/react-components` | `>=9.4.0 <=9.46.2` | 9.68.0 |

The manifest's `<platform-library name="Fluent" version="...">` value must fall in `9.4.0–9.46.2`,
even though the platform currently *loads* 9.68.0 at runtime. This range is unchanged in current
docs — it is **not** a stale brief assumption.

**Surprising, verified discrepancy:** `pac pcf init --framework react` (CLI v2.16.1, installed
fresh in this session) scaffolds `<platform-library name="Fluent" version="9.68.0" />` by
default — i.e. the CLI's own template currently emits a version **outside** the documented
`<=9.46.2` ceiling. We could not test against a live Dataverse environment (no interactive
`pac auth` per repo rules), so we don't know whether platform-side manifest validation at `pac pcf
push`/solution import time would accept, clamp, or reject `9.68.0`. We are treating the
**documented** `9.4.0–9.46.2` range as authoritative for everything the generator emits, and
flagging the CLI template's `9.68.0` default as a discrepancy to re-verify with a real environment
before Phase 2 ships broadly (`UNVERIFIED-AT-RUNTIME`).

**Component availability, installed and inspected directly (not guessed):**

Installed `@fluentui/react-components` at the documented ceiling (`9.46.2`) and separately at the
CLI's scaffolded default (`9.68.0`), then checked real `Object.keys()` on the resolved package for
each name the brief flagged as risky:

| Component | @ 9.46.2 (manifest ceiling) | @ 9.68.0 (CLI default / current loaded) |
|---|---|---|
| `TagPicker` | missing | **present** |
| `Rating` / `RatingDisplay` | missing | **present** |
| `Carousel` / `CarouselNav` | missing | **present** |
| `TeachingPopover` | missing | **present** |
| `SwatchPicker` | missing | **present** |
| `Table` / `DataGrid` | present | present |
| `Drawer` | present | present |
| `MenuGrid` | missing | missing |
| `Calendar` / `DatePicker` / `TimePicker` | missing | missing |
| `RangeSlider` | missing | missing (no export of this name found) |

(`9.46.2` exposes 848 total exports; `9.68.0` exposes 1199.)

**Where the still-missing ones actually live** (checked real npm registry, not assumed):

- `Calendar`/`DatePicker`/`TimePicker` ("Compat Components" in the brief) are **separate,
  pre-1.0 packages**: `@fluentui/react-calendar-compat@0.4.9`,
  `@fluentui/react-datepicker-compat@0.6.42`, `@fluentui/react-timepicker-compat@0.4.44`. These
  are not part of `@fluentui/react-components` at any version and therefore **cannot** be
  declared via the single `platform-library name="Fluent"` element at all — they would have to be
  bundled as ordinary dependencies.
- `MenuGrid` ("Preview") is `@fluentui/react-menu-grid-preview@0.5.12` — same situation, separate
  pre-1.0 package, not reachable via the platform library.
- `RangeSlider`: we could not find a dedicated npm package or a differently-named export covering
  it in either `@fluentui/react-components` version. Marked `UNVERIFIED` — needs a follow-up
  check against the live `Preview Components/RangeSlider` Storybook story before Phase 3 (the
  Storybook-sourced inventory fork separately reported the main `react.fluentui.dev` instance has
  no dedicated Charts section and may have incomplete Preview coverage too — see
  `inventory/README.md`).

## Decision

Per component, pick one of three strategies (brief section 4, decision (a)/(b)/(c)):

1. **Platform library (preferred)** — for everything confirmed present in
   `@fluentui/react-components` within `9.4.0–9.46.2`. This is almost all of the `Components/*`
   family (DataGrid, Table, Drawer, and the ~60+ others not spot-checked here but sharing the same
   package/version). Manifest declares `<platform-library name="Fluent" version="9.46.2" />`
   (not `9.68.0` — see discrepancy note above) and the control's own `package.json` lists
   `@fluentui/react-components` as a `peerDependency`/type-only `devDependency` pinned to
   `9.46.2`, never bundled.
2. **Bundle a newer/separate Fluent package into that control** — for the handful of
   `Components/*` names that only exist above `9.46.2` (`TagPicker`, `Rating`, `RatingDisplay`,
   `Carousel`, `CarouselNav`, `TeachingPopover`, `SwatchPicker`, and likely a few more not yet
   spot-checked) **and** for every Preview/Compat-family control backed by its own pre-1.0
   package (`Calendar`, `DatePicker`, `TimePicker`, `MenuGrid`, `RangeSlider` pending
   verification). These controls lose the platform-library bundle-size and shared-theme-context
   benefit (ADR-0001's consequences, ADR-0004 covers the context-collision risk this creates) and
   must be tracked against the size budget (ADR-0003).
3. **Defer** — not needed yet; nothing inspected so far is unavailable outright.

## Consequences

- The generator (section 3.1) needs a per-`ComponentSpec` field, `fluentDelivery:
  "platform" | "bundled"`, driving whether it emits a `<platform-library name="Fluent">` element
  and a type-only dependency, or a real bundled dependency plus a size-budget check.
- Every component spec must record the exact npm package + version it actually compiled against,
  not an assumption — this ADR's table seeds `inventory/fluent-version-compat.json` (to be
  generated in full for all ~75 components once specs exist, not spot-checked by hand).
- Before Phase 2 batches containing the "bundled" group ship, re-verify the `9.68.0` CLI-default
  vs. `9.46.2` documented-ceiling discrepancy against a real Dataverse environment if/when the
  user is able to run `pac pcf push` locally (we cannot do this from this unattended session).
