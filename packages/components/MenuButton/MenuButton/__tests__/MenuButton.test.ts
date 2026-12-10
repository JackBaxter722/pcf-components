import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { createMockContext, createMockEvents } from "@fluentpcf/core/testing/mockContext";
import { MenuButton } from "../index";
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
        Label: stringProp("Options"),
        Appearance: enumProp("secondary"),
        Shape: enumProp("rounded"),
        Size: enumProp("medium"),
        Disabled: twoOptionsProp(false),
        DisabledFocusable: twoOptionsProp(false),
        ...overrides,
    };
}

describe("MenuButton control", () => {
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

    test("renders the Label text", () => {
        const control = new MenuButton();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.textContent).toBe("Options");
    });

    test("toggles Open and fires OnOpenChange when clicked", () => {
        const control = new MenuButton();
        const events = createMockEvents<ComponentFramework.IEventBag>();
        const notifyOutputChanged = jest.fn();
        const context = createMockContext<IInputs>({ parameters: makeParameters(), events });
        control.init(context, notifyOutputChanged);

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });
        expect(control.getOutputs()).toEqual({ Open: false });

        act(() => {
            container.querySelector("button")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });

        expect(events.OnOpenChange as jest.Mock).toHaveBeenCalledTimes(1);
        expect(notifyOutputChanged).toHaveBeenCalledTimes(1);
        expect(control.getOutputs()).toEqual({ Open: true });
    });
});
