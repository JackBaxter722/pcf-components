/**
 * Shared InputEvent command parser (ADR-0005 Decision 2).
 *
 * The reference repo's convention (confirmed in docs/reference-analysis.md, DetailsList):
 * `InputEvent` is a `SingleLine.Text` input property carrying a command string such as
 * `"SetSelection:abc,def"`, parsed with a prefix + rest split. A host can call `updateView`
 * many times (resize, unrelated prop changes) without writing a new command, so each control
 * must dedup on the *same* InputEvent string to avoid re-firing a command on every re-render —
 * verified necessary against a real PCF host render cycle in ADR-0005's spike.
 */

export interface InputEventHandler {
  /** The command prefix, matched against the text before the first ":" (or the whole string if there is no ":"). */
  prefix: string;
  /** Invoked with the text after the prefix's ":" (empty string if the command has no payload). */
  handle: (payload: string) => void;
}

/**
 * Stateful parser: call `process(rawValue)` from `updateView` with the current
 * `context.parameters.InputEvent.raw` value. Returns `true` if a handler ran (new, non-empty
 * command), `false` otherwise (unchanged value, or no matching handler).
 */
export class InputEventParser {
  private lastValue: string | undefined;

  constructor(private readonly handlers: readonly InputEventHandler[]) {}

  process(rawValue: string | null | undefined): boolean {
    if (!rawValue || rawValue === this.lastValue) {
      return false;
    }
    this.lastValue = rawValue;

    const separatorIndex = rawValue.indexOf(":");
    const prefix = separatorIndex === -1 ? rawValue : rawValue.slice(0, separatorIndex);
    const payload = separatorIndex === -1 ? "" : rawValue.slice(separatorIndex + 1);

    const handler = this.handlers.find((h) => h.prefix === prefix);
    if (!handler) {
      return false;
    }
    handler.handle(payload);
    return true;
  }
}
