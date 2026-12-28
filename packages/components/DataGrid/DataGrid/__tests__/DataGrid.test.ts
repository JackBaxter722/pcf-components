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

    it("offers keyboard column resizing via a right-click context menu on a resizable column's header", () => {
        const resizableColumns = columns.map((c) => (c.id === "name" ? { ...c, ColResizable: true } : c));
        const { view } = setup({ Columns: mockDataset(resizableColumns) });
        const header = view.container.querySelector("[role='columnheader']") as HTMLElement;
        act(() => {
            header.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
        });
        const item = Array.from(document.querySelectorAll<HTMLElement>("[role='menuitem']")).find(
            (e) => e.textContent === "Keyboard Column Resizing",
        );
        expect(item).toBeTruthy();
        view.unmount();
    });

    it("does not offer a resize context menu when no column is resizable", () => {
        const { view } = setup();
        const header = view.container.querySelector("[role='columnheader']") as HTMLElement;
        act(() => {
            header.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
        });
        expect(document.querySelector("[role='menuitem']")).toBeNull();
        view.unmount();
    });

    it("sets focusMode=none (no cell-level tab stop) on single-focusable-element cells (actions, link)", () => {
        const { view } = setup();
        const cells = Array.from(view.container.querySelectorAll<HTMLElement>("[role='gridcell']"));
        const linkCell = cells.find((c) => c.querySelector("a"));
        const actionsCell = cells.find((c) => c.querySelector("button[aria-label='More actions']"));
        expect(linkCell?.hasAttribute("tabindex")).toBe(false);
        expect(actionsCell?.hasAttribute("tabindex")).toBe(false);
        view.unmount();
    });

    it("sets focusMode=cell (tabindex=0) on a plain cell with no focusable content", () => {
        const { view } = setup();
        const badgeCell = Array.from(view.container.querySelectorAll<HTMLElement>("[role='gridcell']")).find((c) =>
            c.querySelector(".fui-Badge"),
        );
        expect(badgeCell?.getAttribute("tabindex")).toBe("0");
        view.unmount();
    });

    it("sets focusMode=group (tabster focus trap) on the first text column's cells when InlineRowActions is on", () => {
        const { view } = setup({ InlineRowActions: true });
        const editCell = view.container.querySelector("button[aria-label='Edit']")?.closest("[role='gridcell']");
        expect(editCell?.hasAttribute("data-tabster")).toBe(true);
        view.unmount();
    });

    it("still raises RowAction with the correct keys after a second render with fresh dataset array instances", () => {
        const { control, ctx, view } = setup({ InlineRowActions: true });
        const next = mockContext<never>({
            Columns: mockDataset(columns.map((c) => ({ ...c }))),
            Records: mockDataset(records.map((r) => ({ ...r }))),
            RowActions: mockDataset(actions.map((a) => ({ ...a }))),
            InlineRowActions: true,
        });
        view.rerender(control.updateView(next as never));
        const edit = view.container.querySelector("button[aria-label='Edit']") as HTMLElement;
        act(() => {
            edit.click();
        });
        expect(next.events.OnCellAction).toHaveBeenCalled();
        expect(ctx.events.OnCellAction).not.toHaveBeenCalled();
        expect(control.getOutputs()).toMatchObject({ EventName: "RowAction", EventRowKey: "r1", EventValue: "edit" });
        view.unmount();
    });

    it("opens a right-click context menu of RowActions on a row when RowContextMenu is on", () => {
        const { control, ctx, view } = setup({ RowContextMenu: true });
        const row = view.container.querySelectorAll("[role='row']")[1] as HTMLElement;
        act(() => {
            row.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
        });
        const item = Array.from(document.querySelectorAll<HTMLElement>("[role='menuitem']")).find((e) => e.textContent === "Edit");
        expect(item).toBeTruthy();
        act(() => {
            item?.click();
        });
        expect(ctx.events.OnCellAction).toHaveBeenCalled();
        expect(control.getOutputs()).toMatchObject({ EventName: "RowAction", EventValue: "edit" });
        view.unmount();
    });

    it("does not wrap rows in a context menu when RowContextMenu is off", () => {
        const { view } = setup();
        const row = view.container.querySelectorAll("[role='row']")[1] as HTMLElement;
        act(() => {
            row.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
        });
        expect(document.querySelector("[role='menuitem']")).toBeNull();
        view.unmount();
    });

    it("does not add a row context menu when there are no RowActions, even with RowContextMenu on", () => {
        const { view } = setup({ RowContextMenu: true, RowActions: mockDataset([]) });
        const row = view.container.querySelectorAll("[role='row']")[1] as HTMLElement;
        act(() => {
            row.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
        });
        expect(document.querySelector("[role='menuitem']")).toBeNull();
        view.unmount();
    });

    it("right-clicking a row for its context menu does not also toggle row selection", () => {
        const { ctx, view } = setup({ RowContextMenu: true, SelectionMode: "multiselect" });
        const row = view.container.querySelectorAll("[role='row']")[1] as HTMLElement;
        act(() => {
            row.dispatchEvent(new MouseEvent("contextmenu", { bubbles: true, cancelable: true }));
        });
        expect(ctx.events.OnChange).not.toHaveBeenCalled();
        view.unmount();
    });

    it("adds the composite-navigation tabster attribute to rows when CompositeFocusMode is on", () => {
        const { view } = setup({ CompositeFocusMode: true });
        const row = view.container.querySelectorAll("[role='row']")[1] as HTMLElement;
        expect(row.hasAttribute("data-tabster")).toBe(true);
        view.unmount();
    });

    it("does not add the composite-navigation tabster attribute to rows by default", () => {
        const { view } = setup();
        const row = view.container.querySelectorAll("[role='row']")[1] as HTMLElement;
        expect(row.hasAttribute("data-tabster")).toBe(false);
        view.unmount();
    });

    it("changes the selected row's class when SelectionAppearance is neutral instead of the brand default", () => {
        const brand = setup({ SelectionMode: "multiselect", InputEvent: "SetSelection:r1" });
        const brandRow = brand.view.container.querySelectorAll("[role='row']")[1] as HTMLElement;
        const brandClass = brandRow.className;
        brand.view.unmount();

        const neutral = setup({ SelectionMode: "multiselect", SelectionAppearance: "neutral", InputEvent: "SetSelection:r1" });
        const neutralRow = neutral.view.container.querySelectorAll("[role='row']")[1] as HTMLElement;
        expect(neutralRow.className).not.toBe(brandClass);
        neutral.view.unmount();
    });

    it("still renders a resizable grid when ResizableColumnsAutoFit is off", () => {
        const resizableColumns = columns.map((c) => (c.id === "name" ? { ...c, ColResizable: true } : c));
        const { view } = setup({ Columns: mockDataset(resizableColumns), ResizableColumnsAutoFit: false });
        expect(view.container.querySelector("[role='grid']")).not.toBeNull();
        expect(view.container.querySelectorAll("[role='columnheader']")).toHaveLength(columns.length);
        view.unmount();
    });
});
