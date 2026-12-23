# Screenshot tool

Generates the static PNGs under `docs/screenshots/` that each component's generated README embeds
(see `buildReadme` in `tools/generate.mjs`). This is a one-time/manual batch tool, not part of the
build or `npm run generate` pipeline — screenshots are committed images, not regenerated on every
build.

It renders each control's real PCF class (`index.ts`) in a real browser (via a standalone webpack
bundle + Playwright), using mock `context.parameters`/datasets defined in `fixtures.tsx` — the same
shape `packages/core/testing.ts` uses for unit tests, reimplemented without Jest in `mockContext.ts`.

## Regenerating screenshots

```sh
cd tools/screenshots
node build.mjs            # bundles render.tsx + fixtures.tsx into dist/bundle.js
node capture.mjs          # captures every fixture into ../../docs/screenshots/<Name>.png
node capture.mjs Button Tree   # capture only the named fixture(s)
```

Requires Playwright, which is not a repo dependency (the cloud sandbox this was built in has it
installed globally at `/opt/node-tools/node_modules/playwright`); install it locally
(`npm i -D playwright`) if that path isn't available.

## Adding a fixture for a new control

Add an entry to `fixtures.tsx`'s `fixtures` map: the control's class, a representative set of
`parameters` (and any dataset via `mockDataset`), and an explicit `width` (most controls) and/or
`height` (only when the control would otherwise render with no visible height, e.g. charts) sized
for how the control should look in a screenshot — don't set `height` otherwise, so content governs
its own height and the capture isn't left with dead space.

An overlay control (Popover, Dropdown, Combobox, Menu, TeachingPopover, DatePicker, Toast) needs
whatever the control exposes to force it open: a direct boolean prop (e.g. `Open: true`), or an
`InputEvent` command (e.g. `InputEvent: "Open"`, or `"Show:info|Title|Body|timeout|id"` for Toast —
check `ManifestConstants.ts` for the exact command name and argument format).

Then run `node build.mjs && node capture.mjs` and update `tools/generate.mjs`'s README embed logic
only if the directory layout changes — it already picks up any `docs/screenshots/<Name>.png` that
exists automatically.
