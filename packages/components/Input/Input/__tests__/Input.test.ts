import * as ReactDOM from "react-dom";
import { act, Simulate } from "react-dom/test-utils";
import { createMockContext, createMockEvents } from "@fluentpcf/core/testing/mockContext";
import { Input } from "../index";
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
        Value: stringProp(""),
        Placeholder: stringProp("Type here"),
        Size: enumProp("medium"),
        Required: twoOptionsProp(false),
        ValidationMessage: stringProp(""),
        ValidationState: enumProp("none"),
        Appearance: enumProp("outline"),
        InputType: enumProp("text"),
        ...overrides,
    };
}

describe("Input control", () => {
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

    test("renders the bound Value and Placeholder", () => {
        const control = new Input();
        const context = createMockContext<IInputs>({
            parameters: makeParameters({ Value: stringProp("hello") }),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        const inputEl = container.querySelector("input");
        expect(inputEl?.value).toBe("hello");
        expect(inputEl?.placeholder).toBe("Type here");
    });

    test("fires OnChange and updates getOutputs when the user types (the real event path)", () => {
        const control = new Input();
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

        const inputEl = container.querySelector("input")!;
        act(() => {
            inputEl.value = "typed value";
            Simulate.change(inputEl);
        });

        expect((events.OnChange as jest.Mock)).toHaveBeenCalledTimes(1);
        expect(notifyOutputChanged).toHaveBeenCalledTimes(1);
        expect(control.getOutputs()).toEqual({ Value: "typed value" });
    });

    test("maps InputType to the rendered <input>'s type attribute", () => {
        const control = new Input();
        const context = createMockContext<IInputs>({
            parameters: makeParameters({ InputType: enumProp("email") }),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.querySelector("input")?.type).toBe("email");
    });

    test("disables the rendered input via context.mode.isControlDisabled", () => {
        const control = new Input();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
            mode: { ...createMockContext<IInputs>().mode, isControlDisabled: true },
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.querySelector("input")?.disabled).toBe(true);
    });
});
