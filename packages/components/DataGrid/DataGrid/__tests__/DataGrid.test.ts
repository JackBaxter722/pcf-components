import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { createMockContext, createMockEvents } from "@fluentpcf/core/testing/mockContext";
import { DataGrid } from "../index";
import { IInputs } from "../generated/ManifestTypes";

type FakeRecord = Record<string, string | number | boolean>;

function makeDataSet(records: Record<string, FakeRecord>, order: string[]): ComponentFramework.PropertyTypes.DataSet {
    return {
        loading: false,
        sortedRecordIds: order,
        records: Object.fromEntries(
            Object.entries(records).map(([id, fields]) => [
                id,
                {
                    getRecordId: () => id,
                    getFormattedValue: (col: string) => String(fields[col] ?? ""),
                    getValue: (col: string) => fields[col],
                } as unknown as ComponentFramework.PropertyHelper.DataSetApi.EntityRecord,
            ]),
        ),
    } as unknown as ComponentFramework.PropertyTypes.DataSet;
}

function stringProp(value: string | null): ComponentFramework.PropertyTypes.StringProperty {
    return { raw: value } as ComponentFramework.PropertyTypes.StringProperty;
}
function enumProp<T extends string>(value: T): ComponentFramework.PropertyTypes.EnumProperty<T> {
    return { raw: value } as ComponentFramework.PropertyTypes.EnumProperty<T>;
}
function twoOptionsProp(value: boolean): ComponentFramework.PropertyTypes.TwoOptionsProperty {
    return { raw: value } as ComponentFramework.PropertyTypes.TwoOptionsProperty;
}

const columnsDataset = makeDataSet(
    {
        name: { ColDisplayName: "Name", ColSortable: true, ColResizable: false, ColWidth: 0 },
        age: { ColDisplayName: "Age", ColSortable: true, ColResizable: false, ColWidth: 0 },
    },
    ["name", "age"],
);

const recordsDataset = makeDataSet(
    {
        r1: { name: "Alice", age: "30" },
        r2: { name: "Bob", age: "25" },
    },
    ["r1", "r2"],
);

function makeParameters(overrides: Partial<IInputs> = {}): IInputs {
    return {
        InputEvent: stringProp(null),
        SelectionMode: enumProp("none"),
        ResizableColumns: twoOptionsProp(false),
        Records: recordsDataset,
        Columns: columnsDataset,
        ...overrides,
    };
}

describe("DataGrid control", () => {
    let container: HTMLDivElement;

    beforeEach(() => {
        container = document.createElement("div");
        document.body.appendChild(container);
    });

    afterEach(() => {
        act(() => {
            ReactDOM.unmountComponentAtNode(container);
        });
        container.remove();
    });

    test("renders header and row cells from the Columns/Records datasets", () => {
        const control = new DataGrid();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.textContent).toContain("Name");
        expect(container.textContent).toContain("Age");
        expect(container.textContent).toContain("Alice");
        expect(container.textContent).toContain("Bob");
    });

    test("the real onSortChange handler sets Sort outputs and fires OnSort", () => {
        const control = new DataGrid();
        const events = createMockEvents<ComponentFramework.IEventBag>();
        const notifyOutputChanged = jest.fn();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events,
        });
        control.init(context, notifyOutputChanged);

        const element = control.updateView(context);
        const onSortChange = (element.props as { onSortChange: (ev: unknown, state: { sortColumn: string }) => void })
            .onSortChange;

        onSortChange({}, { sortColumn: "age" });

        expect(notifyOutputChanged).toHaveBeenCalledTimes(1);
        expect((events.OnSort as jest.Mock)).toHaveBeenCalledTimes(1);
        expect(control.getOutputs()).toMatchObject({ EventName: "Sort", EventColumn: "age" });
    });

    test("the real onSelectionChange handler sets Select outputs, SelectedRowKeys, and fires OnSelect", () => {
        const control = new DataGrid();
        const events = createMockEvents<ComponentFramework.IEventBag>();
        const notifyOutputChanged = jest.fn();
        const context = createMockContext<IInputs>({
            parameters: makeParameters({ SelectionMode: enumProp("multiselect") }),
            events,
        });
        control.init(context, notifyOutputChanged);

        const element = control.updateView(context);
        const onSelectionChange = (
            element.props as { onSelectionChange: (ev: unknown, data: { selectedItems: Set<string> }) => void }
        ).onSelectionChange;

        onSelectionChange({}, { selectedItems: new Set(["r1", "r2"]) });

        expect((events.OnSelect as jest.Mock)).toHaveBeenCalledTimes(1);
        expect(control.getOutputs()).toMatchObject({ EventName: "Select", SelectedRowKeys: "r1,r2" });
    });

    test("InputEvent ClearSelection clears SelectedRowKeys, and the dedup guard ignores a repeated value", () => {
        const control = new DataGrid();
        const notifyOutputChanged = jest.fn();
        const context = createMockContext<IInputs>({
            parameters: makeParameters({ SelectionMode: enumProp("multiselect") }),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, notifyOutputChanged);

        // Seed a selection the same way the real UI would, via the real handler.
        const firstRender = control.updateView(context);
        (
            firstRender.props as { onSelectionChange: (ev: unknown, data: { selectedItems: Set<string> }) => void }
        ).onSelectionChange({}, { selectedItems: new Set(["r1"]) });
        expect(control.getOutputs().SelectedRowKeys).toBe("r1");

        notifyOutputChanged.mockClear();
        const clearContext = createMockContext<IInputs>({
            parameters: makeParameters({ InputEvent: stringProp("ClearSelection"), SelectionMode: enumProp("multiselect") }),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(clearContext, notifyOutputChanged);
        control.updateView(clearContext);
        expect(control.getOutputs().SelectedRowKeys).toBe("");
        expect(notifyOutputChanged).toHaveBeenCalledTimes(1);

        // Re-rendering with the *same* InputEvent value must not re-fire the command (ADR-0005's
        // dedup guard) — simulate a host re-render with an unrelated prop change.
        notifyOutputChanged.mockClear();
        control.updateView(clearContext);
        expect(notifyOutputChanged).not.toHaveBeenCalled();
    });
});
