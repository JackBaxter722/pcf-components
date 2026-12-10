import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { createMockContext, createMockEvents } from "@fluentpcf/core/testing/mockContext";
import { CounterBadge } from "../index";
import { IInputs } from "../generated/ManifestTypes";

function numberProp(value: number): ComponentFramework.PropertyTypes.WholeNumberProperty {
    return { raw: value } as ComponentFramework.PropertyTypes.WholeNumberProperty;
}
function enumProp<T extends string>(value: T): ComponentFramework.PropertyTypes.EnumProperty<T> {
    return { raw: value } as ComponentFramework.PropertyTypes.EnumProperty<T>;
}
function twoOptionsProp(value: boolean): ComponentFramework.PropertyTypes.TwoOptionsProperty {
    return { raw: value } as ComponentFramework.PropertyTypes.TwoOptionsProperty;
}

function makeParameters(overrides: Partial<IInputs> = {}): IInputs {
    return {
        Count: numberProp(3),
        Appearance: enumProp("filled"),
        Color: enumProp("brand"),
        Shape: enumProp("circular"),
        Size: enumProp("medium"),
        Dot: twoOptionsProp(false),
        ShowZero: twoOptionsProp(false),
        OverflowCount: numberProp(99),
        ...overrides,
    };
}

describe("CounterBadge control", () => {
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

    test("renders the Count", () => {
        const control = new CounterBadge();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.textContent).toBe("3");
    });

    test("does not render the count when ShowZero is false and Count is 0", () => {
        const control = new CounterBadge();
        const context = createMockContext<IInputs>({
            parameters: makeParameters({ Count: numberProp(0), ShowZero: twoOptionsProp(false) }),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.textContent).toBe("");
    });

    test("respects OverflowCount formatting (count above overflow renders with a plus)", () => {
        const control = new CounterBadge();
        const context = createMockContext<IInputs>({
            parameters: makeParameters({ Count: numberProp(150), OverflowCount: numberProp(99) }),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.textContent).toBe("99+");
    });
});
