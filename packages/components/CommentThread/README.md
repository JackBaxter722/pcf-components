# CommentThread

A scrollable comment/message thread built on @fluentui-contrib/react-chat (Chat/ChatMessage/ChatMyMessage, the Teams chat package), with a text composer to post a new comment.

Family: Components · Template: dataset · Fluent delivery: bundled

Storybook parity: contrib_packages-react-chat-chat--docs — see `parity/CommentThread.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| NewComment | Multiple | bound | no | Composer text (two-way bound, like Textarea's Value); cleared after OnSubmit. |
| Placeholder | SingleLine.Text | input | no | Composer placeholder text. |
| SubmitLabel | SingleLine.Text | input | no | Submit button text. |
| SubmitDisabled | TwoOptions | input | no | Disables the submit button (e.g. while posting). |
| ShowComposer | TwoOptions | input | no | Shows the composer; hide it for a read-only thread. |
| SubmittedComment | Multiple | output | no | Text that was in the composer when Send was last pressed (NewComment is cleared right after). |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnSubmit | event | Raised when the Send button is pressed (see SubmittedComment). |

## Datasets

### Comments

- `CommentKey` (SingleLine.Text)
- `CommentAuthor` (SingleLine.Text)
- `CommentBody` (Multiple)
- `CommentTimestamp` (SingleLine.Text)
- `CommentImageUrl` (SingleLine.Text)
- `CommentColor` (SingleLine.Text)
- `IsMine` (TwoOptions)
- `Decoration` (SingleLine.Text)
- `Status` (SingleLine.Text)

## Parity

Status: verified · Bundle tier: bundled-fluent

@fluentui-contrib/react-chat is a separate npm scope from @fluentui/react-components (a Microsoft contrib package, not part of the host's platform Fluent bundle at any version), so this is bundled (own copy of react-components pinned to 9.75.3, like DatePicker/Nav/PeoplePicker/TeachingPopover), sizeTier bundled-fluent. Chat is a plain styled div wrapper (useChat.js/renderChat.js: no built-in list role). ChatMessage (other people) and ChatMyMessage (the signed-in user) are read directly from useChatMessage.js/renderChatMessage.js and useChatMyMessage.js/renderChatMyMessage.js: both place author+timestamp+details in a name-line above body.children, then decorationLabel, the body, decorationIcon and reactions; avatar (ChatMessage only) and statusIcon/actions (ChatMyMessage only) render outside that structure, and the package itself gates the avatar slot off whenever attached is 'center'/'bottom' (useChatMessage.js), so this control always passes an Avatar and lets the package decide whether to show it. attached ('top'|'center'|'bottom'|unset) is computed, not a dataset column: consecutive rows with the same CommentAuthor and IsMine are grouped exactly like Teams groups consecutive messages from one person. decoration ('important'|'urgent'|'mention'|'mentionEveryone' on ChatMessage, 'important'|'urgent' only on ChatMyMessage per ChatMyMessageProps) and status ('sending'|'received'|'read'|'failed'|'blocked'|'scheduled', ChatMyMessage only) auto-render their own icon via the package's internal getDecorationIcon/getStatusIcon (confirmed in useChatMyMessage.js) - not this control's own icon registry, hence usesIcons: false. Avatar name/color/image reuse the exact Color enum and runtime validation already verified for AvatarGroup/ProfileCard. The README's own sample (Chat > ChatMessage avatar={<Avatar .../>} > ChatMyMessage) is the control's structural basis. The composer (NewComment/SubmitLabel/OnSubmit) is this control's own addition, not part of react-chat, modeled on Textarea's bound Value convention (SubmittedComment captures the text at the moment Send is pressed, since NewComment is cleared right after so the maker's bound variable empties for a 'type and send' flow).

## Unmapped Fluent props

- `ChatMessage/ChatMyMessage reactions, details, decorationLabel slots`: Free-form slot content (e.g. custom reaction picker) is not expressible as PCF dataset columns.
- `ChatMyMessage actions slot`: Per-message hover actions (e.g. edit/delete) would need another dataset-of-datasets; out of scope for a first version.
- `ChatMessage/ChatMyMessage persistentTimestamp, showAnimation`: Per-message style flags; not exposed as per-row columns to keep the dataset small.
- `Avatar active/activeAppearance/shape, presence badge`: Not needed for a static message history; see ProfileCard's own unmapped notes for the same calls.

---
Generated from `specs/CommentThread.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
