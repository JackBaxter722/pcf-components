import { mockContext, mockDataset, render } from "../../../../core/testing";

// Simulating a real Fluent column-resize drag/keyboard interaction isn't reliable in jsdom (it
// depends on real layout measurements). DataGridView is stubbed here to call onColumnResize
// directly, so this test covers the control's own wiring (tracked width, output, event) in
// isolation from Fluent's internal resize mechanics, which the "offers keyboard column resizing"
// test in DataGrid.test.ts already covers for the context-menu entry point.
jest.mock("../DataGrid", () => ({
    __esModule: true,
    ...jest.requireActual("../DataGrid"),
    DataGridView: (props: { onColumnResize: (columnId: string, width: number) => void }): null => {
        props.onColumnResize("name", 220);
        return null;
    },
}));

// eslint-disable-next-line @typescript-eslint/no-var-requires
const { DataGrid } = require("../index") as typeof import("../index");

describe("DataGrid column resize wiring", () => {
    it("tracks a resized column's width, reports it in ColumnWidths and raises OnColumnResize", () => {
        const control = new DataGrid();
        const notify = jest.fn();
        const ctx = mockContext<never>({
            Columns: mockDataset([{ id: "name", ColDisplayName: "Asset", ColCellType: "text", ColResizable: true }]),
            Records: mockDataset([]),
            RowActions: mockDataset([]),
        });
        control.init(ctx as never, notify);
        render(control.updateView(ctx as never));
        expect(JSON.parse(control.getOutputs().ColumnWidths as string)).toEqual({ name: 220 });
        expect(ctx.events.OnColumnResize).toHaveBeenCalledTimes(1);
    });
});
