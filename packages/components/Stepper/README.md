# Stepper

Multi-step progress indicator (horizontal or vertical) for wizards and multi-step custom pages.

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/Stepper.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Steps | Multiple | input | yes | JSON array of { key, label, description? } steps, in display order. |
| ActiveKey | SingleLine.Text | input | no | Key of the current step. Steps earlier in the array are completed, later ones are upcoming. Empty, or a key not present in Steps, activates the first step. |
| ErrorKeys | SingleLine.Text | input | no | Comma-separated step keys to show with an error indicator instead of their number/checkmark. |
| Orientation | Enum | input | no | Layout direction. |
| AllowStepClick | TwoOptions | input | no | Lets the user click a completed step to raise OnStepClick. Has no effect on the current or upcoming steps. |
| ActiveIndex | Whole.None | output | no | 0-based position of ActiveKey within Steps, or -1 if Steps is empty. |
| ClickedKey | SingleLine.Text | output | no | Key of the completed step most recently clicked. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnStepClick | event | Raised when a completed step is clicked (AllowStepClick must be true). See ClickedKey. |


## Parity

Status: verified · Bundle tier: icons

Original composite control: there is no Stepper/step-progress export anywhere in the installed @fluentui/react-components@9.46.2 .d.ts, confirmed by grep - Fluent 2's step pattern is a design-guidance composition, not a packaged component, same situation as PageHeader/SectionHeader. Steps is a JSON array (same Multiple-property convention as PageHeader's Actions/Meta), not a dataset, because a step list is small, ordered and typically static per page rather than record-bound. Step state is derived, not stored per-step: a step's index relative to the Steps array position of ActiveKey decides completed/current/upcoming, and ErrorKeys (comma-joined, same convention as MessageBar's DismissedKeys) overrides a completed or current step to the error visual. Completed steps use the shared curated icon registry's Checkmark (packages/core/icons.ts, ADR-0003, already imported by Nav - this control adds zero new icon imports); error steps reuse the registry's Warning icon; current/upcoming steps show their 1-based position as a number inside the same circle, not an icon. AllowStepClick gates OnStepClick to completed steps only (clicking the current or an upcoming step never fires it), matching the common wizard convention of only letting you jump back to steps you have already finished.

## Unmapped Fluent props

_none recorded yet_

---
Generated from `specs/Stepper.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
