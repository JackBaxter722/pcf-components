import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { createMockContext, createMockEvents } from "@fluentpcf/core/testing/mockContext";
import { PresenceBadge } from "../index";
import { IInputs } from "../generated/ManifestTypes";

function enumProp<T extends string>(value: T): ComponentFramework.PropertyTypes.EnumProperty<T> {
    return { raw: value } as ComponentFramework.PropertyTypes.EnumProperty<T>;
}
function twoOptionsProp(value: boolean): ComponentFramework.PropertyTypes.TwoOptionsProperty {
    return { raw: value } as ComponentFramework.PropertyTypes.TwoOptionsProperty;
}

function makeParameters(overrides: Partial<IInputs> = {}): IInputs {
    return {
        Status: enumProp("available"),
        OutOfOffice: twoOptionsProp(false),
        Size: enumProp("medium"),
        ...overrides,
    };
}

describe("PresenceBadge control", () => {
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

    test("renders a root element for every Status enum value", () => {
        const statuses: Array<IInputs["Status"]["raw"]> = [
            "available",
            "away",
            "busy",
            "do-not-disturb",
            "offline",
            "out-of-office",
            "blocked",
            "unknown",
        ];
        for (const status of statuses) {
            const control = new PresenceBadge();
            const context = createMockContext<IInputs>({
                parameters: makeParameters({ Status: enumProp(status) }),
                events: createMockEvents<ComponentFramework.IEventBag>(),
            });
            control.init(context, jest.fn());
            act(() => {
                ReactDOM.render(control.updateView(context), container);
            });
            expect(container.querySelector("span")).not.toBeNull();
        }
    });

    test("getOutputs returns an empty object", () => {
        const control = new PresenceBadge();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());
        expect(control.getOutputs()).toEqual({});
    });
});
