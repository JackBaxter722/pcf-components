// Shared open/closed state for the "container pattern" controls (Drawer, Popover, TeachingPopover):
// the state lives in the control instance (so it can be exposed as the IsOpen output and driven by
// InputEvent commands) and a hook mirrors it into React, so the view re-renders on its own even if
// the host does not call updateView after notifyOutputChanged.
import * as React from 'react';

export class OpenState {
  private value: boolean;
  private lastInput: boolean | null | undefined;
  private readonly listeners = new Set<() => void>();

  constructor(initial = false) {
    this.value = initial;
  }

  get open(): boolean {
    return this.value;
  }

  /** Returns true when the state actually changed. */
  set(next: boolean): boolean {
    if (next === this.value) return false;
    this.value = next;
    this.listeners.forEach((l) => l());
    return true;
  }

  /**
   * Applies the controlled `Open` input only when its value differs from the previous input value,
   * so a user-driven close is not undone by an unchanged bound variable. Returns true on a state change.
   */
  syncInput(raw: boolean | null | undefined): boolean {
    if (raw === null || raw === undefined || raw === this.lastInput) return false;
    this.lastInput = raw;
    return this.set(raw);
  }

  subscribe(listener: () => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }
}

export function useOpenState(state: OpenState): boolean {
  const [open, setOpen] = React.useState(state.open);
  React.useEffect(() => {
    setOpen(state.open);
    return state.subscribe(() => setOpen(state.open));
  }, [state]);
  return open;
}
