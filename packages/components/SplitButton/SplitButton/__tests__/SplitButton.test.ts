import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { createMockContext, createMockEvents } from "@fluentpcf/core/testing/mockContext";
import { SplitButton } from "../index";
import { IInputs } from "../generated/ManifestTypes";

function stringProp(value: string): ComponentFramework.PropertyTypes.StringProperty {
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
        Label: stringProp("Send"),
        Appearance: enumProp("secondary"),
        Shape: enumProp("rounded"),
        Size: enumProp("medium"),
        Disabled: twoOptionsProp(false),
        DisabledFocusable: twoOptionsProp(false),
        ...overrides,
    };
}

describe("SplitButton control", () => {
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

    test("renders the primary action Label and two buttons", () => {
        const control = new SplitButton();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.textContent).toBe("Send");
        expect(container.querySelectorAll("button").length).toBe(2);
    });

    test("fires OnSelect from the primary action button and OnOpenChange from the menu button", () => {
        const control = new SplitButton();
        const events = createMockEvents<ComponentFramework.IEventBag>();
        const context = createMockContext<IInputs>({ parameters: makeParameters(), events });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        const buttons = container.querySelectorAll("button");
        act(() => {
            buttons[0].dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(events.OnSelect as jest.Mock).toHaveBeenCalledTimes(1);

        act(() => {
            buttons[1].dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });
        expect(events.OnOpenChange as jest.Mock).toHaveBeenCalledTimes(1);
    });
});
