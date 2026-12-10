import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { createMockContext, createMockEvents } from "@fluentpcf/core/testing/mockContext";
import { Link } from "../index";
import { IInputs } from "../generated/ManifestTypes";

function stringProp(value: string | null): ComponentFramework.PropertyTypes.StringProperty {
    return { raw: value } as ComponentFramework.PropertyTypes.StringProperty;
}
function enumProp<T extends string>(value: T): ComponentFramework.PropertyTypes.EnumProperty<T> {
    return { raw: value } as ComponentFramework.PropertyTypes.EnumProperty<T>;
}
function twoOptionsProp(value: boolean): ComponentFramework.PropertyTypes.TwoOptionsProperty {
    return { raw: value } as ComponentFramework.PropertyTypes.TwoOptionsProperty;
}

function makeParameters(overrides: Partial<IInputs> = {}): IInputs {
    return {
        Content: stringProp("Learn more"),
        Href: stringProp("https://example.com"),
        Target: stringProp(null),
        Appearance: enumProp("default"),
        Inline: twoOptionsProp(false),
        Disabled: twoOptionsProp(false),
        DisabledFocusable: twoOptionsProp(false),
        ...overrides,
    };
}

describe("Link control", () => {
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

    test("renders Content as an anchor with the given Href", () => {
        const control = new Link();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        const anchor = container.querySelector("a");
        expect(anchor?.textContent).toBe("Learn more");
        expect(anchor?.getAttribute("href")).toBe("https://example.com");
    });

    test("renders as a button (not an anchor) when Href is not set", () => {
        const control = new Link();
        const context = createMockContext<IInputs>({
            parameters: makeParameters({ Href: stringProp(null) }),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.querySelector("a")).toBeNull();
        expect(container.querySelector("button")).not.toBeNull();
    });

    test("fires OnSelect when clicked", () => {
        const control = new Link();
        const events = createMockEvents<ComponentFramework.IEventBag>();
        const context = createMockContext<IInputs>({ parameters: makeParameters(), events });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        act(() => {
            container.querySelector("a")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });

        expect(events.OnSelect as jest.Mock).toHaveBeenCalledTimes(1);
    });
});
