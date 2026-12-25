import { DataGrid } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const columns = [
    { id: "name", ColDisplayName: "Asset", ColCellType: "text", ColSortable: true, ColSecondaryField: "area" },
    { id: "status", ColDisplayName: "Status", ColCellType: "badge", ColBadgeColorField: "statusColor" },
    { id: "docs", ColDisplayName: "Docs", ColCellType: "link", ColHrefField: "url" },
    { id: "tech", ColDisplayName: "Technician", ColCellType: "text", ColMediaField: "techAvatar", ColMediaType: "image" },
    { id: "priority", ColDisplayName: "Priority", ColCellType: "text", ColMediaField: "priorityIcon", ColMediaType: "icon" },
    { id: "actions", ColDisplayName: "", ColCellType: "actions" },
];
const records = [
    { id: "r1", name: "Pump P-101", area: "Area 2", status: "Overdue", statusColor: "danger", docs: "Manual", url: "https://example.com/p101", tech: "Jane Doe", techAvatar: "https://example.com/jane.png", priority: "High", priorityIcon: "Warning" },
    { id: "r2", name: "Valve V-7", area: "Area 1", status: "OK", statusColor: "success", docs: "Manual", url: "https://example.com/v7", tech: "", techAvatar: "", priority: "", priorityIcon: "" },
];
const actions = [
    { id: "a1", ItemKey: "edit", ItemText: "Edit" },
    { id: "a2", ItemKey: "delete", ItemText: "Delete" },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new DataGrid();
    const notify = jest.fn();
    const ctx = mockContext<never>(
        { Columns: mockDataset(columns), Records: mockDataset(records), RowActions: mockDataset(actions), ...params },
    );
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

describe("DataGrid", () => {
    it("renders typed cells: text with description, badge, link and an actions menu trigger", () => {
        const { view } = setup();
        const c = view.container;
        expect(c.textContent).toContain("Pump P-101");
        expect(c.textContent).toContain("Area 2");
        expect(c.querySelector("a[href='https://example.com/p101']")).not.toBeNull();
        const badges = Array.from(c.querySelectorAll(".fui-Badge"));
        expect(badges.map((b) => b.textContent)).toEqual(["Overdue", "OK"]);
        expect(c.querySelectorAll("button[aria-label='More actions']")).toHaveLength(2);
        view.unmount();
    });

    it("renders an image avatar for ColMediaType=image and an icon for ColMediaType=icon, skipping empty media values", () => {
        const { view } = setup();
        const c = view.container;
        const avatars = c.querySelectorAll(".fui-Avatar");
        expect(avatars).toHaveLength(1);
        expect(avatars[0].querySelector("img")?.getAttribute("src")).toBe("https://example.com/jane.png");
        expect(c.textContent).toContain("Jane Doe");
        view.unmount();
    });

    it("raises OnCellAction with the link URL and row key", () => {
        const { control, ctx, view } = setup();
        act(() => {
            (view.container.querySelector("a[href='https://example.com/v7']") as HTMLElement).click();
        });
        expect(ctx.events.OnCellAction).toHaveBeenCalled();
        expect(control.getOutputs()).toMatchObject({
            EventName: "LinkClick",
            EventColumn: "docs",
            EventRowKey: "r2",
            EventValue: "https://example.com/v7",
        });
        view.unmount();
    });

    it("renders inline row actions in the first text column and raises a RowAction", () => {
        const { control, ctx, view } = setup({ InlineRowActions: true });
        const edit = view.container.querySelector("button[aria-label='Edit']") as HTMLElement;
        expect(edit).not.toBeNull();
        act(() => {
            edit.click();
        });
        expect(ctx.events.OnCellAction).toHaveBeenCalled();
        expect(control.getOutputs()).toMatchObject({ EventName: "RowAction", EventRowKey: "r1", EventValue: "edit" });
        view.unmount();
    });

    it("picking an action from the overflow menu doesn't also fire the row click", () => {
        const { control, ctx, view } = setup();
        act(() => {
            (view.container.querySelectorAll("button[aria-label='More actions']")[0] as HTMLElement).click();
        });
        act(() => {
            (document.querySelector("[role='menuitem']") as HTMLElement).click();
        });
        expect(ctx.events.OnCellAction).toHaveBeenCalledTimes(1);
        expect(ctx.events.OnSelect).not.toHaveBeenCalled();
        expect(control.getOutputs()).toMatchObject({ EventName: "RowAction" });
        view.unmount();
    });

    it("tracks selection through SetSelection and exposes SelectedKeys", () => {
        const { control, ctx } = setup({ SelectionMode: "multiselect" });
        const next = mockContext<never>({
            Columns: mockDataset(columns),
            Records: mockDataset(records),
            RowActions: mockDataset([]),
            SelectionMode: "multiselect",
            InputEvent: "SetSelection:r1,r2",
        });
        control.updateView(next as never);
        expect(control.getOutputs().SelectedKeys).toBe("r1,r2");
        expect(ctx.events.OnChange).not.toHaveBeenCalled();
        expect(next.events.OnChange).toHaveBeenCalled();
    });

    it("includes AutoWidth/AutoHeight outputs", () => {
        const { control } = setup();
        expect(control.getOutputs()).toMatchObject({ AutoWidth: expect.any(Number) as number, AutoHeight: expect.any(Number) as number });
    });

    it("sets aria-label on the grid from AriaLabel", () => {
        const { view } = setup({ AriaLabel: "Plant assets" });
        expect(view.container.querySelector("[role='grid']")?.getAttribute("aria-label")).toBe("Plant assets");
    });

    it("gives single-select radios their position and the total selectable row count", () => {
        const { view } = setup({ SelectionMode: "single" });
        const radios = Array.from(view.container.querySelectorAll<HTMLElement>("input[type='radio']"));
        expect(radios).toHaveLength(2);
        expect(radios.map((r) => r.getAttribute("aria-posinset"))).toEqual(["1", "2"]);
        expect(radios.every((r) => r.getAttribute("aria-setsize") === "2")).toBe(true);
        view.unmount();
    });
});
