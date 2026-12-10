import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { createMockContext, createMockEvents } from "@fluentpcf/core/testing/mockContext";
import { Badge } from "../index";
import { IInputs } from "../generated/ManifestTypes";

function stringProp(value: string): ComponentFramework.PropertyTypes.StringProperty {
    return { raw: value } as ComponentFramework.PropertyTypes.StringProperty;
}
function enumProp<T extends string>(value: T): ComponentFramework.PropertyTypes.EnumProperty<T> {
    return { raw: value } as ComponentFramework.PropertyTypes.EnumProperty<T>;
}

function makeParameters(overrides: Partial<IInputs> = {}): IInputs {
    return {
        Label: stringProp("New"),
        Appearance: enumProp("filled"),
        Color: enumProp("brand"),
        Shape: enumProp("circular"),
        Size: enumProp("medium"),
        ...overrides,
    };
}

describe("Badge control", () => {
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

    test("renders the Label content", () => {
        const control = new Badge();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.textContent).toBe("New");
    });

    test("every Color enum value renders without error", () => {
        const colors: Array<IInputs["Color"]["raw"]> = [
            "brand",
            "danger",
            "important",
            "informative",
            "severe",
            "subtle",
            "success",
            "warning",
        ];
        for (const color of colors) {
            const control = new Badge();
            const context = createMockContext<IInputs>({
                parameters: makeParameters({ Color: enumProp(color) }),
                events: createMockEvents<ComponentFramework.IEventBag>(),
            });
            control.init(context, jest.fn());
            act(() => {
                ReactDOM.render(control.updateView(context), container);
            });
            expect(container.querySelector("div")).not.toBeNull();
        }
    });

    test("getOutputs returns an empty object", () => {
        const control = new Badge();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());
        expect(control.getOutputs()).toEqual({});
    });
});
