# ADR-0005: Event scheme — `<event>` + outputs + `InputEvent`, proven end to end

Status: Accepted
Date: 2026-12-10

## Context

Brief section 5 specifies a dual event scheme: a manifest `<event>` raised via
`context.events.<Name>()`, with matching output properties (`EventName`/`EventKey`/`EventValue`
in our generalization of the brief's `EventColumn`/`EventRowKey`) set *before* the event fires so
Power Fx can read what happened, plus an `InputEvent` free-text command channel for the
imperative-command direction (no methods exist on a PCF control instance to call from outside).
Phase 0 (e) asks us to prove this end to end.

## What we built and verified

A full scratch control (`EventSample`, `pac pcf init -t field -fw react`) implementing both
halves of the scheme — not a mock, the real manifest/TypeScript/build pipeline:

- **Manifest**: `InputEvent` (`usage="input"`), `EventName`/`EventKey`/`EventValue`
  (`usage="output"`), and `<event name="OnItemSelected" .../>`.
- **Verified, undocumented-by-the-brief constraint**: `pcf-scripts build`'s manifest validator
  rejected our first attempt outright —
  ```
  [pcf-1056] [Error] OnSelect is a reserved system event name, use common-event OnSelect instead.
  ```
  `OnSelect` (and presumably other "standard" names the brief lists in section 5 — `OnChange`,
  `OnOpenChange`, `OnDismiss`, `OnSort`, `OnPageChange`, `OnFocus`, `OnBlur`) are **reserved**:
  they must be declared as `<common-event name="OnSelect">` (Card's actual pattern, confirmed in
  `docs/reference-analysis.md`), not as a custom `<event>`. A custom `<event>` element is only for
  genuinely new, component-specific event names (we used `OnItemSelected` instead and the manifest
  validated). **Generator rule, confirmed not assumed:** the generator must check the brief's
  section-5 "standard events" list against PCF's reserved common-event names and route each one to
  `<common-event>`, reserving `<event>` for names outside that set.
- **`context.events.<Name>()` is real** — confirmed against live Microsoft Learn docs
  ("Define Events (preview)", "Events" reference page): event nodes in the manifest become
  callable methods on `context.events`. It is explicitly marked **preview / pre-release
  documentation, subject to change** — worth flagging in any control README that relies on it.
- **Runtime behavior, proven with a real executed test** (not asserted from reading code): wrote
  `verify-events.ts`, ran with `ts-node --transpile-only` against the actual compiled control
  class (`EventSample`), a literal `ComponentFramework.Context`-shaped mock (not a full
  `MockContext`, following the reference repo's own pattern of a minimal mock per scenario), and
  asserted:
  1. A click inside the control's React tree → `getOutputs()` returns the expected
     `EventName`/`EventKey`/`EventValue` triple, `notifyOutputChanged` fires exactly once, and
     `context.events.OnItemSelected()` fires exactly once.
  2. Writing an `InputEvent` command string (`"Select:abc"`) and calling `updateView` produces the
     identical effect through the command-parsing path (`handleInputEvent`), matching
     DetailsList's real `context.parameters.InputEvent.raw` + substring-command pattern from the
     reference repo.
  3. Re-rendering with the **same** `InputEvent` value does **not** re-fire the event — the
     `lastInputEvent` dedup guard (same technique as DetailsList) is necessary because a host can
     call `updateView` many times (resize, unrelated prop changes) before writing a new command.
  All 11 assertions passed.

**Honesty note per section 1/ground rules:** this was verified with `pac pcf init` + `pcf-scripts
build` (real manifest/compiler) plus a real executed Node/ts-node test harness. It was **not**
tested inside an actual canvas app or model-driven form — that needs an interactive `pac auth`
login this unattended session cannot perform. Say "built and unit-tested," not "tested in Power
Apps."

## Decision

1. Adopt the scheme as specified, with the reserved-name routing rule above baked into the
   generator (`ComponentSpec.events[].isCommonEvent` derived automatically from a fixed reserved-
   name table, not left to each spec author to get right).
2. `InputEvent` command parsing (`packages/core/inputEvent.ts`) is shared, generic code: a tiny
   parser that takes a list of `{ prefix, handler }` entries per control and the dedup-by-last-
   value guard, so every control gets DetailsList's correct behavior without re-implementing it.
3. Every control's generated test suite (section 8 gate 3, "every event path") gets an
   auto-generated `verify-events.ts`-style harness from the same `ComponentSpec`, run under Jest
   in the real pipeline (this spike used `ts-node` only because Jest wasn't wired into a one-off
   scratch project — Phase 1's reference controls use real Jest, matching the reference repo's
   `jest.config.js`/`__mocks__` convention from `docs/reference-analysis.md`).

## Consequences

- The generator needs the PCF reserved-common-event-name list as static data; get it from the
  current Microsoft Learn docs at generation time, not hand-maintained from memory (flag for
  Phase 1: verify the full reserved list, not just `OnSelect`, before the generator ships).
  **Resolved in ADR-0006**: verified against a real build — the list is just `{OnSelect,
  OnChange}`, not the brief's full section-5 "standard events" list this ADR assumed; `OnSort`
  and similar names are custom `<event>`s, not `<common-event>`s.
- README generation (section 7/8) must state, for every control that uses `context.events`, that
  the underlying platform feature is in preview.
