import * as ReactDOM from "react-dom";
import { act } from "react-dom/test-utils";
import { createMockContext, createMockEvents } from "@fluentpcf/core/testing/mockContext";
import { Text } from "../index";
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
        Content: stringProp("Hello world"),
        Align: enumProp("start"),
        Size: enumProp("300"),
        Weight: enumProp("regular"),
        Font: enumProp("base"),
        Italic: twoOptionsProp(false),
        Underline: twoOptionsProp(false),
        Strikethrough: twoOptionsProp(false),
        Block: twoOptionsProp(false),
        Truncate: twoOptionsProp(false),
        Wrap: twoOptionsProp(true),
        ...overrides,
    };
}

describe("Text control", () => {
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

    test("renders the Content text", () => {
        const control = new Text();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        act(() => {
            ReactDOM.render(control.updateView(context), container);
        });

        expect(container.textContent).toBe("Hello world");
    });

    test("falls back to the default size when an out-of-range Size string is given", () => {
        const control = new Text();
        const context = createMockContext<IInputs>({
            // eslint-disable-next-line @typescript-eslint/no-explicit-any
            parameters: makeParameters({ Size: enumProp("9999" as any) }),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());

        expect(() =>
            act(() => {
                ReactDOM.render(control.updateView(context), container);
            }),
        ).not.toThrow();
        expect(container.textContent).toBe("Hello world");
    });

    test("getOutputs returns an empty object", () => {
        const control = new Text();
        const context = createMockContext<IInputs>({
            parameters: makeParameters(),
            events: createMockEvents<ComponentFramework.IEventBag>(),
        });
        control.init(context, jest.fn());
        expect(control.getOutputs()).toEqual({});
    });
});
