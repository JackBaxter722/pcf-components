import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { createMockContext, createMockEvents } from "@fluentpcf/core/testing/mockContext";
import { CompoundButton } from "../index";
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
        Label: stringProp("Save file"),
        SecondaryContent: stringProp("Updates the document on disk"),
        Appearance: enumProp("secondary"),
        Shape: enumProp("rounded"),
        Size: enumProp("medium"),
        Disabled: twoOptionsProp(false),
        DisabledFocusable: twoOptionsProp(false),
        ...overrides,
    };
}

describe("CompoundButton control", () => {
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

    test("renders Label and SecondaryContent", () => {
        const control = new CompoundButton();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.textContent).toContain("Save file");
        expect(container.textContent).toContain("Updates the document on disk");
    });

    test("fires OnSelect when clicked", () => {
        const control = new CompoundButton();
        const events = createMockEvents<ComponentFramework.IEventBag>();
        const context = createMockContext<IInputs>({ parameters: makeParameters(), events });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        act(() => {
            container.querySelector("button")?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
        });

        expect(events.OnSelect as jest.Mock).toHaveBeenCalledTimes(1);
    });

    test("honors Disabled", () => {
        const control = new CompoundButton();
        const context = createMockContext<IInputs>({
            parameters: makeParameters({ Disabled: twoOptionsProp(true) }),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.querySelector("button")?.disabled).toBe(true);
    });
});
