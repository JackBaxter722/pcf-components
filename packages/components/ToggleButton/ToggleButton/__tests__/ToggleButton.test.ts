import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { createMockContext, createMockEvents } from "@fluentpcf/core/testing/mockContext";
import { ToggleButton } from "../index";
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
        Label: stringProp("Bold"),
        Checked: twoOptionsProp(false),
        Appearance: enumProp("secondary"),
        Shape: enumProp("rounded"),
        Size: enumProp("medium"),
        IsAccessible: twoOptionsProp(false),
        Disabled: twoOptionsProp(false),
        DisabledFocusable: twoOptionsProp(false),
        ...overrides,
    };
}

describe("ToggleButton control", () => {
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

    test("renders unchecked by default", () => {
        const control = new ToggleButton();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.querySelector("button")?.getAttribute("aria-pressed")).toBe("false");
    });

    test("toggles Checked and fires OnChange when clicked", () => {
        const control = new ToggleButton();
        const events = createMockEvents<ComponentFramework.IEventBag>();
        const notifyOutputChanged = jest.fn();
        const context = createMockContext<IInputs>({ parameters: makeParameters(), events });
        control.init(context, notifyOutputChanged);

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        act(() => {
            container.querySelector("button")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });

        expect(events.OnChange as jest.Mock).toHaveBeenCalledTimes(1);
        expect(notifyOutputChanged).toHaveBeenCalledTimes(1);
        expect(control.getOutputs()).toEqual({ Checked: true });
    });

    test("honors a bound Checked=true", () => {
        const control = new ToggleButton();
        const context = createMockContext<IInputs>({
            parameters: makeParameters({ Checked: twoOptionsProp(true) }),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.querySelector("button")?.getAttribute("aria-pressed")).toBe("true");
    });
});
