import type { CSSProperties } from "react";

/**
 * Accessibility helpers (brief section 3.3). Small, genuinely reusable pieces — not a full a11y
 * framework; Fluent's own components already handle most ARIA wiring internally, so this stays
 * to the two things that are still the control author's job: composing multiple describedby
 * sources (e.g. a Field's own hint plus a control-specific one), and announcing a
 * dynamically-set validation message to screen readers without requiring an extra visible
 * element.
 */

/**
 * Joins any number of element ids for an `aria-describedby` attribute, skipping falsy entries
 * (the pattern every Fluent `Field`/validation example needs: a hint id that's only sometimes
 * present can't leave a stray leading/trailing space or an orphaned "undefined" in the string).
 */
export function composeDescribedBy(...ids: (string | undefined | null | false)[]): string | undefined {
  const joined = ids.filter((id): id is string => Boolean(id)).join(" ");
  return joined.length > 0 ? joined : undefined;
}

/**
 * Inline style for visually-hidden-but-screen-reader-visible text (the standard "sr-only"
 * technique — `display:none` would also hide it from assistive tech, so this clips instead of
 * hiding). Use for a status/announcement node that shouldn't take up layout space.
 */
export const visuallyHiddenStyle: CSSProperties = {
  position: "absolute",
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  border: 0,
};
