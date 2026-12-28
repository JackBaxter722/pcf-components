import * as React from "react";
import { Avatar, AvatarProps, Button, Textarea } from "@fluentui/react-components";
import { Chat, ChatMessage, ChatMyMessage } from "@fluentui-contrib/react-chat";

export type Attached = "top" | "center" | "bottom" | undefined;

export interface CommentRow {
    key: string;
    author: string;
    body: string;
    timestamp: string | null;
    imageUrl: string | null;
    color: AvatarProps["color"];
    isMine: boolean;
    decoration: string | null;
    status: string | null;
    attached: Attached;
}

export interface CommentThreadViewProps {
    comments: CommentRow[];
    newComment: string;
    placeholder: string;
    submitLabel: string;
    submitDisabled: boolean;
    showComposer: boolean;
    onNewCommentChange: (value: string) => void;
    onSubmit: () => void;
}

// ChatMessage's decoration accepts important|urgent|mention|mentionEveryone; ChatMyMessage's
// accepts only important|urgent (ChatMyMessageProps). An unsupported value for the row's variant
// is dropped rather than passed through, matching the package's own narrower type on "my" rows.
function myDecorationFor(row: CommentRow): "important" | "urgent" | undefined {
    return row.decoration === "important" || row.decoration === "urgent" ? row.decoration : undefined;
}

function decorationFor(row: CommentRow): "important" | "urgent" | "mention" | "mentionEveryone" | undefined {
    if (row.decoration === "important" || row.decoration === "urgent" || row.decoration === "mention" || row.decoration === "mentionEveryone") {
        return row.decoration;
    }
    return undefined;
}

function statusFor(row: CommentRow): "sending" | "received" | "read" | "failed" | "blocked" | "scheduled" | undefined {
    if (!row.isMine) return undefined;
    switch (row.status) {
        case "sending":
        case "received":
        case "read":
        case "failed":
        case "blocked":
        case "scheduled":
            return row.status;
        default:
            return undefined;
    }
}

export const CommentThreadView = ({
    comments,
    newComment,
    placeholder,
    submitLabel,
    submitDisabled,
    showComposer,
    onNewCommentChange,
    onSubmit,
}: CommentThreadViewProps): React.ReactElement => (
    <div style={{ display: "flex", flexDirection: "column", gap: 8, minHeight: 0 }}>
        <Chat>
            {comments.map((row) =>
                row.isMine ? (
                    <ChatMyMessage key={row.key} attached={row.attached} decoration={myDecorationFor(row)} status={statusFor(row)} timestamp={row.timestamp ?? undefined}>
                        {row.body}
                    </ChatMyMessage>
                ) : (
                    <ChatMessage
                        key={row.key}
                        attached={row.attached}
                        decoration={decorationFor(row)}
                        author={row.author}
                        timestamp={row.timestamp ?? undefined}
                        avatar={<Avatar name={row.author} image={row.imageUrl ? { src: row.imageUrl } : undefined} color={row.color} size={28} />}
                    >
                        {row.body}
                    </ChatMessage>
                ),
            )}
        </Chat>
        {showComposer ? (
            <div style={{ display: "flex", gap: 8, alignItems: "flex-end" }}>
                <Textarea
                    style={{ flex: 1 }}
                    value={newComment}
                    placeholder={placeholder}
                    onChange={(_, data) => onNewCommentChange(data.value)}
                />
                <Button appearance="primary" disabled={submitDisabled} onClick={onSubmit}>
                    {submitLabel}
                </Button>
            </div>
        ) : null}
    </div>
);
