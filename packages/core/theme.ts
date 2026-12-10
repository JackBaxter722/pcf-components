/**
 * Theme bridge (brief section 3.3 / ADR-0004).
 *
 * Verified against live Microsoft Learn docs (learn.microsoft.com/power-apps/developer/
 * component-framework/fluent-modern-theming, "Theming" reference page): a control that
 * declares `<platform-library name="Fluent">` in its manifest (every `fluentDelivery: "platform"`
 * control in this repo — ADR-0002) gets the host's modern theme automatically, because it shares
 * the platform's own React context. It needs none of this helper.
 *
 * This helper exists for `fluentDelivery: "bundled"` / `"bundled-private"` controls (charts,
 * Copilot — ADR-0004), which bundle their own private Fluent/React instance and therefore do
 * NOT share that context. Those controls must read `context.fluentDesignLanguage` themselves
 * and pass it into their own `FluentProvider`, or they render with Fluent's default theme and
 * visually clash with the host app.
 */

export interface PlatformTheme {
  tokenTheme: ComponentFramework.FluentDesignState["tokenTheme"];
  isDarkTheme: boolean;
}

/**
 * Returns the platform's current Fluent v9 theme tokens, or `undefined` if modern theming isn't
 * enabled for this host (older model-driven forms, or canvas apps without the modern-controls
 * feature — confirmed as a real possibility by the docs' own
 * `context.fluentDesignLanguage?.tokenTheme` null-check example).
 *
 * A `bundled`/`bundled-private` control should fall back to its own default Fluent theme when
 * this returns `undefined`, not throw.
 */
export function getPlatformTheme<TInputs>(
  context: ComponentFramework.Context<TInputs>,
): PlatformTheme | undefined {
  const fluentDesignLanguage = context.fluentDesignLanguage;
  if (!fluentDesignLanguage) {
    return undefined;
  }
  return {
    tokenTheme: fluentDesignLanguage.tokenTheme,
    isDarkTheme: fluentDesignLanguage.isDarkTheme ?? false,
  };
}
