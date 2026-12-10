/**
 * Shared Jest mock-context builder (brief section 3.3 / section 8), generalizing the reference
 * repo's per-control `__mocks__/mock-context.ts` (confirmed in docs/reference-analysis.md:
 * `DetailsList/DetailsList/__mocks__/mock-context.ts` hand-implements `mode.isVisible`,
 * `mode.isControlDisabled`, `mode.trackContainerResize`/`setControlState` as jest mocks, `client`,
 * and a canvas-specific `accessibility.assignedTabIndex`) so every control's Jest suite builds
 * its context from one typed factory instead of re-implementing this boilerplate per control.
 *
 * This is deliberately a *partial* mock — only the members controls in this repo actually read
 * (events, mode, parameters, resources) — extended per-test with `overrides`, matching the
 * reference repo's own pattern of "a minimal mock per scenario" rather than one giant fake.
 */

export function createMockContext<TInputs>(
  overrides: Partial<ComponentFramework.Context<TInputs>> = {},
): ComponentFramework.Context<TInputs> {
  const base = {
    mode: {
      isVisible: true,
      isControlDisabled: false,
      trackContainerResize: jest.fn(),
      setControlState: jest.fn(),
      setFullScreen: jest.fn(),
      // Canvas apps assign a positive tab index that a real control must mirror — the reference
      // repo's own mock carries this exact shim with the exact same caveat.
      allocatedWidth: -1,
      allocatedHeight: -1,
      label: "",
      setCurrentFocus: jest.fn(),
    },
    client: {
      getClient: jest.fn(() => "Web"),
      getFormFactor: jest.fn(() => 1),
      disableScroll: false,
      isNetworkAvailable: jest.fn(() => true),
      isOffline: jest.fn(() => false),
    },
    events: {} as ComponentFramework.Context<TInputs>["events"],
    parameters: {} as TInputs,
    resources: {
      getString: jest.fn((id: string) => id),
      getResource: jest.fn(),
    },
    updatedProperties: [],
  } as unknown as ComponentFramework.Context<TInputs>;

  return { ...base, ...overrides };
}

/**
 * Wraps `jest.fn()` event handlers in a `context.events`-shaped proxy, so a test can assert
 * `context.events.OnSelect` (or any event name) was called without typing out every event the
 * control's manifest declares.
 */
export function createMockEvents<TEvents extends object>(): TEvents {
  return new Proxy(
    {},
    {
      get: (target: Record<string, unknown>, prop: string) => {
        if (!(prop in target)) {
          target[prop] = jest.fn();
        }
        return target[prop];
      },
    },
  ) as TEvents;
}
