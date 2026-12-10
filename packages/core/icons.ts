/**
 * Icon registry helper (ADR-0003).
 *
 * ADR-0003's spike measured a single Fluent icon import at 457 KiB (griffel + stylis + the
 * icon-chunk siblings webpack pulls in alongside it, none shared with the platform's own Fluent
 * instance) and decided: each control that needs icons imports a small, static, per-control
 * subset — not a dynamic/on-demand loader (PCF ships one `bundle.js`; there is nowhere for a
 * dynamic `import()` chunk to be served from) — with a plain `Image`/text fallback as a
 * first-class option for controls that don't need icons at all (`usesIcons: false` in the spec).
 *
 * This module is the *shape* that pattern takes, not a full icon catalogue: a control with
 * `usesIcons: true` defines its own small map literal (its "static subset") using this type, so
 * the generator/spec can validate it rather than each control inventing an ad hoc shape.
 */

import type { FunctionComponent } from "react";

/** One control's statically-imported icon subset: icon name (as used by its spec) -> component. */
export type IconSubset = Readonly<Record<string, FunctionComponent>>;

/**
 * Looks up `name` in `subset`, returning `undefined` for an unknown name rather than throwing —
 * a bad/renamed icon name coming from a Power Fx-set property should degrade to the no-icon
 * fallback, not crash the control.
 */
export function resolveIcon(subset: IconSubset, name: string | null | undefined): FunctionComponent | undefined {
  if (!name) {
    return undefined;
  }
  return subset[name];
}
