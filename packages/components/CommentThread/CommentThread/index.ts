import { IInputs, IOutputs } from "./generated/ManifestTypes";
import * as React from "react";
import type { AvatarProps } from "@fluentui/react-components";
import { Attached, CommentRow, CommentThreadView } from "./CommentThread";

type DataSet = ComponentFramework.PropertyTypes.DataSet;
type AvatarColor = NonNullable<AvatarProps["color"]>;

// Exhaustive on purpose: adding or removing a color in a Fluent upgrade breaks the compile here.
// Same validation already used for AvatarGroup/ProfileCard's own Color property.
const COLORS: Record<AvatarColor, true> = {
    neutral: true, brand: true, colorful: true, "dark-red": true, cranberry: true, red: true, pumpkin: true,
    peach: true, marigold: true, gold: true, brass: true, brown: true, forest: true, seafoam: true,
    "dark-green": true, "light-teal": true, teal: true, steel: true, blue: true, "royal-blue": true,
    cornflower: true, navy: true, lavender: true, purple: true, grape: true, lilac: true, pink: true,
    magenta: true, plum: true, beige: true, mink: true, platinum: true, anchor: true,
};

function toColor(raw: unknown): AvatarColor {
    return typeof raw === "string" && Object.prototype.hasOwnProperty.call(COLORS, raw) ? (raw as AvatarColor) : "colorful";
}

function text(record: ComponentFramework.PropertyHelper.DataSetApi.EntityRecord, field: string): string | null {
    const raw = record.getValue(field);
    if (raw === null || raw === undefined || raw === "") return null;
    return typeof raw === "string" ? raw : record.getFormattedValue(field);
}

// Teams-style grouping: consecutive rows with the same author and IsMine collapse into one
// visual group (avatar/name-line only on the first), matching how react-chat's own attached
// prop (top|center|bottom|unset) is meant to be used (useChatMessage.js gates the avatar slot
// on this exact prop).
function attachedFor(rows: { author: string; isMine: boolean }[], i: number): Attached {
    const sameAsPrev = i > 0 && rows[i - 1].author === rows[i].author && rows[i - 1].isMine === rows[i].isMine;
    const sameAsNext = i < rows.length - 1 && rows[i + 1].author === rows[i].author && rows[i + 1].isMine === rows[i].isMine;
    if (sameAsPrev && sameAsNext) return "center";
    if (sameAsNext) return "top";
    if (sameAsPrev) return "bottom";
    return undefined;
}

function readComments(dataset: DataSet | undefined): CommentRow[] {
    if (!dataset || dataset.loading || !Array.isArray(dataset.sortedRecordIds)) return [];
    const base = dataset.sortedRecordIds.map((id) => {
        const r = dataset.records[id];
        return {
            key: text(r, "CommentKey") ?? id,
            author: text(r, "CommentAuthor") ?? "",
            body: text(r, "CommentBody") ?? "",
            timestamp: text(r, "CommentTimestamp"),
            imageUrl: text(r, "CommentImageUrl"),
            color: toColor(r.getValue("CommentColor")),
            isMine: r.getValue("IsMine") === true,
            decoration: text(r, "Decoration"),
            status: text(r, "Status"),
        };
    });
    return base.map((row, i) => ({ ...row, attached: attachedFor(base, i) }));
}

export class CommentThread implements ComponentFramework.ReactControl<IInputs, IOutputs> {
    private notifyOutputChanged: () => void;
    private context: ComponentFramework.Context<IInputs>;
    private newComment = "";
    private submittedComment = "";

    constructor() {
        // Empty
    }

    public init(context: ComponentFramework.Context<IInputs>, notifyOutputChanged: () => void): void {
        this.notifyOutputChanged = notifyOutputChanged;
        this.context = context;
        this.newComment = context.parameters.NewComment.raw ?? "";
    }

    public updateView(context: ComponentFramework.Context<IInputs>): React.ReactElement {
        this.context = context;
        this.newComment = context.parameters.NewComment.raw ?? "";
        const p = context.parameters;

        return React.createElement(CommentThreadView, {
            comments: readComments(p.Comments),
            newComment: this.newComment,
            placeholder: p.Placeholder.raw ?? "Write a comment…",
            submitLabel: p.SubmitLabel.raw ?? "Send",
            submitDisabled: p.SubmitDisabled.raw === true,
            showComposer: p.ShowComposer.raw !== false,
            onNewCommentChange: (value) => {
                this.newComment = value;
                this.notifyOutputChanged();
            },
            onSubmit: () => {
                this.submittedComment = this.newComment;
                this.newComment = "";
                this.notifyOutputChanged();
                this.context.events.OnSubmit();
            },
        });
    }

    public getOutputs(): IOutputs {
        return {
            NewComment: this.newComment,
            SubmittedComment: this.submittedComment,
        };
    }

    public destroy(): void {
        // Add code to cleanup control if necessary
    }
}
