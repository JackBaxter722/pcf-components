import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { createMockContext, createMockEvents } from "@fluentpcf/core/testing/mockContext";
import { InfoLabel } from "../index";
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
        Content: stringProp("API key"),
        Info: stringProp("Found on the account settings page."),
        Size: enumProp("medium"),
        Required: twoOptionsProp(false),
        ...overrides,
    };
}

describe("InfoLabel control", () => {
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

    test("renders the Content label text and an info button", () => {
        const control = new InfoLabel();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.textContent).toBe("API key");
        expect(container.querySelector("button")).not.toBeNull();
    });

    test("omits the info button when Info is not set", () => {
        const control = new InfoLabel();
        const context = createMockContext<IInputs>({
            parameters: makeParameters({ Info: stringProp(null) }),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.querySelector("button")).toBeNull();
    });
});
