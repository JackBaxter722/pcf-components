import { fieldProps } from "../field";

describe("fieldProps", () => {
    it("passes through label, required, validationState/message and orientation", () => {
        expect(fieldProps({
            Label: { raw: "Email" },
            Required: { raw: true },
            ValidationState: { raw: "error" },
            ValidationMessage: { raw: "Required" },
            Orientation: { raw: "horizontal" },
        })).toMatchObject({
            label: "Email",
            required: true,
            validationState: "error",
            validationMessage: "Required",
            orientation: "horizontal",
        });
    });

    it("passes the hint through when there is no validation message", () => {
        expect(fieldProps({ Hint: { raw: "Optional" } }).hint).toBe("Optional");
    });

    it("suppresses the hint while a validation message is present, per Fluent's Field guidance against showing both", () => {
        const result = fieldProps({ Hint: { raw: "Optional" }, ValidationMessage: { raw: "Required" } });
        expect(result.hint).toBeUndefined();
        expect(result.validationMessage).toBe("Required");
    });
});
