# Plant canvas app (source skeleton)

Power Apps source (`.pa.yaml`) for a two-screen plant inspections app using the
`FluentCAT` controls: Nav, PageHeader, MessageBar, DataGrid, Form, Toast, Export.

**Status: UNVERIFIED.** Not packed or opened in Power Apps Studio. `pac` is not installed
here, and the control variant names and property bindings were derived from the manifests in
`packages/components/*`, so expect to adjust them after import.

Property bindings were last checked against the current specs in `specs/*.json` on 2026-12-23:
`PageHeader.Actions` is a dataset (`ActionKey`/`ActionLabel`/`ActionAppearance`), not a JSON
string, and action/back clicks raise `OnAction`/`OnBack`, not `OnChange`; `Form` raises a
dedicated `OnSubmit` event rather than an `OnChange` with a sentinel `ChangedField`; `Toast`'s
`InputEvent` commands need a `Show:`/`Dismiss:`/`DismissAll` prefix.

## Use
1. Build and import the PCF solution containing the controls, and enable the code components feature
   in the target environment.
2. Create a canvas app, add the code components via **Get more components → Code**, and
   paste in the screens/controls from `Src/App.pa.yaml`, or pack with
   `pac canvas pack --sources apps/plant-canvas-app --msapp plant.msapp` after adding
   the `Entropy`/`CanvasManifest.json` files that `pac canvas unpack` generates.
3. In `App.OnStart`, set `varFormDefinition` to the contents of `Src/form.definition.json`
   (copy of `docs/samples/inspection-screen/form.definition.json`) as a text string.

Sample data lives in collections in `OnStart`; replace them with Dataverse/SharePoint tables.
Toasts are driven by `InputEvent` (`<intent>|<title>|<body>|<timeoutMs>|<id>`); change the id
each time so the event fires.

`exportInspections` demonstrates `Export`: it's headless (`ShowButton: false`) and triggered by
the "Export to Excel" PageHeader action, but its `Records`/`Columns` are the exact same
`colInspections`/`colColumns` collections already bound to `gridInspections` — any control's
dataset output can be pointed at `Export` as-is, with no extra wiring, since it shares DataGrid's
Records/Columns dataset shape.
