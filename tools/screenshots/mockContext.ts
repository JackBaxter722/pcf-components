// Browser-safe re-implementation of packages/core/testing.ts's mockContext/mockDataset, without
// Jest (the harness runs in a real browser via Playwright, not jsdom/Jest).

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
            getFormattedValue: (f: string) => String(row[f] ?? ""),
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
): ComponentFramework.Context<T> {
    const wrapped: Record<string, unknown> = {};
    for (const [k, v] of Object.entries(parameters)) {
        wrapped[k] = v && typeof v === "object" && "sortedRecordIds" in (v as object) ? v : { raw: v };
    }
    const events = new Proxy(
        {},
        {
            get: () => () => {
                /* no-op: this is a static screenshot, events are never observed */
            },
        },
    );
    const params = new Proxy(wrapped, {
        get: (target, name: string) => (name in target ? target[name] : { raw: null }),
    });
    return {
        parameters: params,
        mode: { isControlDisabled: opts.disabled ?? false, isVisible: true, trackContainerResize: () => undefined },
        events,
    } as unknown as ComponentFramework.Context<T>;
}
