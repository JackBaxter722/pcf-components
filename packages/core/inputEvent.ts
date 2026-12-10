// Shared InputEvent command channel (ADR-0005 decision 2): "<Prefix>" or "<Prefix>:<arg>", with
// the DetailsList-style dedup guard so repeated updateView calls don't re-run a command.

export type InputEventHandlers = Record<string, (arg: string) => void>;

export class InputEventChannel {
  private last: string | undefined;

  constructor(private readonly handlers: InputEventHandlers) {}

  /** Returns true when a known command was dispatched. */
  process(raw: string | null | undefined): boolean {
    if (!raw || raw === this.last) return false;
    this.last = raw;
    const idx = raw.indexOf(':');
    const prefix = idx === -1 ? raw : raw.substring(0, idx);
    const arg = idx === -1 ? '' : raw.substring(idx + 1);
    const handler = this.handlers[prefix];
    if (!handler) return false;
    handler(arg);
    return true;
  }
}
