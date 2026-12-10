import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { createMockContext, createMockEvents } from "@fluentpcf/core/testing/mockContext";
import { Button } from "../index";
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
        Label: stringProp("Click me"),
        Appearance: enumProp("secondary"),
        Shape: enumProp("rounded"),
        Disabled: twoOptionsProp(false),
        Size: enumProp("medium"),
        DisabledFocusable: twoOptionsProp(false),
        ...overrides,
    };
}

describe("Button control", () => {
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
        const control = new Button();
        const events = createMockEvents<ComponentFramework.IEventBag>();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events,
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.textContent).toBe("Click me");
    });

    test("fires OnSelect (the real event path) when clicked", () => {
        const control = new Button();
        const events = createMockEvents<ComponentFramework.IEventBag>();
        const notifyOutputChanged = jest.fn();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events,
        });
        control.init(context, notifyOutputChanged);

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        const buttonEl = container.querySelector("button");
        expect(buttonEl).not.toBeNull();

        act(() => {
            buttonEl?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });

        expect((events.OnSelect as jest.Mock)).toHaveBeenCalledTimes(1);
    });

    test("disables the rendered button when Disabled is true", () => {
        const control = new Button();
        const events = createMockEvents<ComponentFramework.IEventBag>();
        const context = createMockContext<IInputs>({
            parameters: makeParameters({ Disabled: twoOptionsProp(true) }),
            events,
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        const buttonEl = container.querySelector("button");
        expect(buttonEl?.disabled).toBe(true);
    });

    test("getOutputs returns an empty object (Button has no bound/output properties)", () => {
        const control = new Button();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        expect(control.getOutputs()).toEqual({});
    });
});
