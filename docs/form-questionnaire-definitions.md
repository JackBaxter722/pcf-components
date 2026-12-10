# Form & Questionnaire definitions

`Form` and `Questionnaire` are driven by one JSON `Definition` property and write their values as JSON
(`Values` / `Answers`). Both share `packages/core/forms.ts` (engine) and `formView.ts` (Fluent rendering).

## Field types

`text`, `email`, `phone`, `url`, `password`, `textarea`, `number`, `spin`, `slider`, `dropdown`, `combobox`,
`radio`, `yesno` (stores `"yes"`/`"no"`), `checkbox`, `checkboxGroup` (string array), `switch`, `date`, `time`,
`datetime`, `rating`. Date/time use native inputs (Fluent DatePicker is a separate compat package, ADR-0002).

Field props: `key` (required, unique), `type`, `label`, `hint`, `placeholder`, `required`, `disabled`, `readOnly`,
`defaultValue`, `options` (strings or `{ value, label, disabled }`), `min`, `max`, `step`, `rows`, `minLength`,
`maxLength`, `pattern`/`patternMessage`, `span` (`1`-`3` or `"full"`), `visibleWhen`, `requiredWhen`, `disabledWhen`.

## Question attachments (Questionnaire)

Add `"attachment": true` (or `{ "label": "Add photo", "accept": "image/*" }`) to any question to show a file picker.
Choosing a file raises `OnFileUpload` with `UploadKey` (the question key), `UploadFileName`, `UploadFileType` and
`UploadFileData` (base64 data URL) set, so Power Fx can perform the upload, e.g.
`If(qn.UploadKey = "photo", Patch(Photos, Defaults(Photos), {Item: qn.UploadKey, Image: qn.UploadFileData}))`.
The image then shows as a 64px thumbnail that cannot be removed or replaced. Supply stored images back through
`Attachments` (`{ "photo": "<url or data URL>" }`), which takes precedence over the local preview.

## Conditions

`{ "field": "status", "op": "eq", "value": "defect" }` (`op` defaults to `eq`; also `neq in notIn gt gte lt lte
empty notEmpty contains truthy falsy`), combined with `{ "all": [...] }`, `{ "any": [...] }`, `{ "not": {...} }`.
Hidden fields are never validated and their answers are removed from the output.

## Example: inspection form (set `Columns` to 1, 2 or 3)

```json
{
  "sections": [
    {
      "title": "Equipment",
      "fields": [
        { "key": "asset", "type": "combobox", "label": "Asset", "required": true, "options": ["Pump 3", "Boiler 1"] },
        { "key": "date", "type": "date", "label": "Inspection date", "required": true },
        { "key": "condition", "type": "radio", "label": "Condition", "options": ["ok", "defect"], "required": true },
        { "key": "defect", "type": "textarea", "label": "Defect details", "span": "full",
          "visibleWhen": { "field": "condition", "value": "defect" }, "required": true }
      ]
    }
  ]
}
```

## Example: questionnaire (`questions` is an alias for `fields`)

```json
{
  "sections": [
    { "title": "Safety", "questions": [
      { "key": "guard", "type": "yesno", "label": "Guard fitted?", "required": true },
      { "key": "why", "type": "text", "label": "Why not?", "required": true,
        "visibleWhen": { "field": "guard", "value": "no" } }
    ] }
  ]
}
```

## Other generic controls

- `PageHeader`: `Title`, `Subtitle`, `Meta` (`[{ "label": "Plant", "value": "North" }]`), `Actions`
  (`[{ "key": "save", "label": "Save", "appearance": "primary" }]`), status badge, back button; `ActionKey` output.
- `SectionHeader`: `Title`, `Description`, `Size`, `Count`, `ActionLabel`, divider.

## Questionnaire step navigator

`ShowStepNav` (default on) renders a subway-style vertical navigator left of the questions, one step per visible
section (it wraps above the questions in narrow containers). Each step shows a Fluent icon for its state, also
exposed as the `Steps` output (`{ "<sectionKey>": "<state>" }`, key = section `key` or `section-<index>`):

| State | Icon | Meaning |
|---|---|---|
| `notStarted` | Circle | nothing answered |
| `inProgress` | CircleHalfFill | answered, but still invalid/incomplete (messages not yet shown) |
| `complete` | CheckmarkCircle | answered and every visible question valid |
| `error` | ErrorCircle | validation messages are showing (after blur, leaving the page, or submit) |

In `paged` layout clicking a step navigates (leaving a page surfaces its errors); in `all` layout it scrolls to the section.
Icons make this the only control in the "icons" bundle tier: build with `--buildMode production` for the size budget.
