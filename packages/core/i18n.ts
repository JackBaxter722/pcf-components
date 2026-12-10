/**
 * i18n helper (brief section 3.3): a thin, typed wrapper over `context.resources.getString`,
 * confirmed as the real PCF resource API (`Resources.getString(id: string): string`, resolved
 * against the control's `.1033.resx`/localized resx files per the manifest's `<resources><resx>`
 * entries — the same mechanism the generator's `buildResx` already emits display/description
 * keys into). This exists so controls look up strings through one typed call instead of poking
 * `context.resources` directly and risking a typo'd key silently returning an empty string.
 */

export function getLocalizedString(
  context: ComponentFramework.Context<unknown>,
  key: string,
  fallback: string,
): string {
  const value = context.resources.getString(key);
  return value || fallback;
}
