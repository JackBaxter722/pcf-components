import { AvatarGroup } from "../index";
import { mockContext, mockDataset, render, act } from "../../../../core/testing";

const rows = [
    { id: "1", ItemKey: "p1", ItemText: "Ana Ruiz", ItemSecondaryText: "Lead inspector", ItemImageUrl: "https://example.test/a.png", ItemColor: "teal" },
    { id: "2", ItemKey: "p2", ItemText: "Ben Okafor", ItemColor: "not-a-color" },
    { id: "3", ItemKey: "p3", ItemText: "Chen Wei" },
    { id: "4", ItemKey: "p4", ItemText: "Dee Park" },
];

function setup(params: Record<string, unknown> = {}) {
    const control = new AvatarGroup();
    const notify = jest.fn();
    const ctx = mockContext<never>({ People: mockDataset(rows), ...params });
    control.init(ctx as never, notify);
    const view = render(control.updateView(ctx as never));
    return { control, notify, ctx, view };
}

const items = (root: ParentNode) => Array.from(root.querySelectorAll(".fui-AvatarGroupItem"));

describe("AvatarGroup", () => {
    it("renders every person inline when they fit, with the image and group role", () => {
        const { view } = setup();
        expect(view.container.querySelector("[role='group']")).not.toBeNull();
        expect(items(view.container)).toHaveLength(4);
        expect(view.container.querySelector("img")?.getAttribute("src")).toBe("https://example.test/a.png");
        expect(view.container.querySelector(".fui-AvatarGroupPopover")).toBeNull();
        // Each person is clickable/keyboard-activatable, so it must be announced as a button, not a plain focusable element.
        expect(items(view.container).every((el) => el.getAttribute("role") === "button")).toBe(true);
        view.unmount();
    });

    it("moves the surplus into the overflow popover via partitionAvatarGroupItems", () => {
        const { view } = setup({ MaxInlineItems: 3 });
        // 3 slots: 2 inline people + the overflow button holding the other 2
        expect(items(view.container)).toHaveLength(2);
        const trigger = view.container.querySelector("button") as HTMLButtonElement;
        expect(trigger.textContent).toBe("+2");
        act(() => {
            trigger.click();
        });
        expect(document.body.querySelectorAll("li.fui-AvatarGroupItem")).toHaveLength(2);
        expect(Array.from(document.body.querySelectorAll("li.fui-AvatarGroupItem")).every((el) => el.getAttribute("role") === "button")).toBe(true);
        view.unmount();
    });

    it("pie layout keeps three inline and lists everyone in the popover", () => {
        const { view } = setup({ Layout: "pie" });
        expect(items(view.container)).toHaveLength(3);
        act(() => {
            (view.container.querySelector("button") as HTMLButtonElement).click();
        });
        expect(document.body.querySelectorAll("li.fui-AvatarGroupItem")).toHaveLength(4);
        view.unmount();
    });

    it("click and Enter on a person set outputs before notify and raise OnSelect", () => {
        const { control, notify, ctx, view } = setup();
        const order: string[] = [];
        notify.mockImplementation(() => order.push("notify"));
        ctx.events.OnSelect.mockImplementation(() => order.push("event"));
        act(() => {
            (items(view.container)[1] as HTMLElement).click();
        });
        expect(control.getOutputs()).toMatchObject({ EventName: "Select", EventKey: "p2", EventValue: "Ben Okafor" });
        expect(order).toEqual(["notify", "event"]);
        act(() => {
            items(view.container)[2].dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
        });
        expect(control.getOutputs().EventKey).toBe("p3");
        view.unmount();
    });

    it("shows role in the title tooltip, tolerates an empty dataset and an invalid size", () => {
        const { view } = setup({ Size: 33 });
        expect((items(view.container)[0] as HTMLElement).title).toBe("Ana Ruiz — Lead inspector");
        view.unmount();
        const empty = setup({ People: mockDataset([]) });
        expect(items(empty.view.container)).toHaveLength(0);
        empty.view.unmount();
    });
});

describe("AvatarGroup sizing", () => {
    it("fills the allocated width and reports its measured size through AutoWidth/AutoHeight", () => {
        const w = jest.spyOn(HTMLElement.prototype, "offsetWidth", "get").mockReturnValue(320);
        const h = jest.spyOn(HTMLElement.prototype, "offsetHeight", "get").mockReturnValue(48);
        try {
            const { control, notify, view } = setup();
            expect((view.container.firstElementChild as HTMLElement).style.width).toBe("100%");
            expect(control.getOutputs()).toMatchObject({ AutoWidth: 320, AutoHeight: 48 });
            expect(notify).toHaveBeenCalled();
            view.unmount();
        } finally {
            w.mockRestore();
            h.mockRestore();
        }
    });
});
