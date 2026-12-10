// Shared Jest helpers: a minimal ComponentFramework.Context mock, dataset builder, and a React 16
// renderer. Imported by per-control tests only (never by index.ts).
import * as React from 'react';
import * as ReactDOM from 'react-dom';
import { act } from 'react-dom/test-utils';

export interface MockRecord {
  id: string;
  [field: string]: unknown;
}

export function mockDataset(rows: MockRecord[] = []): ComponentFramework.PropertyTypes.DataSet {
  const records: Record<string, unknown> = {};
  rows.forEach((row) => {
    records[row.id] = {
      getRecordId: () => row.id,
      getValue: (f: string) => (f in row ? row[f] : null),
      getFormattedValue: (f: string) => String(row[f] ?? ''),
    };
  });
  return {
    loading: false,
    records,
    sortedRecordIds: rows.map((r) => r.id),
    columns: [],
  } as unknown as ComponentFramework.PropertyTypes.DataSet;
}

export function mockContext<T>(
  parameters: Record<string, unknown>,
  opts: { disabled?: boolean } = {},
): ComponentFramework.Context<T> & { events: Record<string, jest.Mock> } {
  const wrapped: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(parameters)) {
    wrapped[k] = v && typeof v === 'object' && 'sortedRecordIds' in (v as object) ? v : { raw: v };
  }
  const events = new Proxy({} as Record<string, jest.Mock>, {
    get(target, name: string) {
      return (target[name] ??= jest.fn());
    },
  });
  // Like the real host, every manifest parameter exists: unspecified ones read as { raw: null }.
  const params = new Proxy(wrapped, {
    get: (target, name: string) => (name in target ? target[name] : { raw: null }),
  });
  return {
    parameters: params,
    mode: { isControlDisabled: opts.disabled ?? false, isVisible: true },
    events,
  } as unknown as ComponentFramework.Context<T> & { events: Record<string, jest.Mock> };
}

export interface Rendered {
  container: HTMLElement;
  rerender: (element: React.ReactElement) => void;
  unmount: () => void;
}

export function render(element: React.ReactElement): Rendered {
  const container = document.createElement('div');
  document.body.appendChild(container);
  act(() => {
    ReactDOM.render(element, container);
  });
  return {
    container,
    rerender: (el) =>
      act(() => {
        ReactDOM.render(el, container);
      }),
    unmount: () => {
      act(() => {
        ReactDOM.unmountComponentAtNode(container);
      });
      container.remove();
    },
  };
}

export { act };
