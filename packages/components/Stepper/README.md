# Stepper

Multi-step progress indicator (horizontal or vertical) for wizards and multi-step custom pages.

![Stepper screenshot](../../../docs/screenshots/Stepper.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/Stepper.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| ActiveKey | SingleLine.Text | input | no | Key of the current step. Steps earlier in the dataset are completed, later ones are upcoming. Empty, or a key not present in Steps, activates the first step. |
| ErrorKeys | SingleLine.Text | input | no | Comma-separated step keys to show with an error indicator instead of their number/checkmark. |
| Orientation | Enum | input | no | Layout direction. |
| AllowStepClick | TwoOptions | input | no | Lets the user click a completed step to raise OnStepClick. Has no effect on the current or upcoming steps. |
| ActiveIndex | Whole.None | output | no | 0-based position of ActiveKey within Steps, or -1 if Steps is empty. |
| ClickedKey | SingleLine.Text | output | no | Key of the completed step most recently clicked. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnStepClick | event | Raised when a completed step is clicked (AllowStepClick must be true). See ClickedKey. |

## Datasets

### Steps

- `StepKey` (SingleLine.Text)
- `StepLabel` (SingleLine.Text)
- `StepDescription` (SingleLine.Text)

## Parity

Status: verified · Bundle tier: icons

Original composite control: there is no Stepper/step-progress export anywhere in the installed @fluentui/react-components@9.46.2 .d.ts, confirmed by grep - Fluent 2's step pattern is a design-guidance composition, not a packaged component, same situation as PageHeader/SectionHeader. Steps was originally ofType Multiple (a JSON array in a text property); it is now a real dataset (StepKey/StepLabel/StepDescription columns), following the same shared-column dataset convention as the dataset-template controls (Menu's Items, Nav's Items - see core/dataset.ts) and matching PageHeader's own Meta/Actions conversion, so a maker binds a Power Fx Table instead of hand-authoring JSON. Step state is derived, not stored per-step: a step's index relative to the dataset's sortedRecordIds position of ActiveKey decides completed/current/upcoming, and ErrorKeys (comma-joined, the same comma-joined-keys convention used elsewhere in this repo, e.g. Tree's ExpandedKeys/CheckedKeys) overrides a completed or current step to the error visual. Completed steps use the shared curated icon registry's Checkmark (packages/core/icons.ts, ADR-0003, already imported by Nav - this control adds zero new icon imports); error steps reuse the registry's Warning icon; current/upcoming steps show their 1-based position as a number inside the same circle, not an icon. AllowStepClick gates OnStepClick to completed steps only (clicking the current or an upcoming step never fires it), matching the common wizard convention of only letting you jump back to steps you have already finished.

## Unmapped Fluent props

_none recorded yet_

---
Generated from `specs/Stepper.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
