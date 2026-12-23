# Toast

Renders a Fluent UI v9 Toaster and shows toasts (Toast/ToastTitle/ToastBody/ToastTrigger) from InputEvent commands: Show:<intent>|<title>|<body>, Dismiss:<id>, DismissAll.

![Toast screenshot](../../../docs/screenshots/Toast.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-toast--default, components-toast--intent, components-toast--toast-positions, components-toast--offset, components-toast--toaster-limit, components-toast--pause-on-hover, components-toast--dismiss-toast, components-toast--dismiss-all, components-toast--custom-timeout, components-toast--inline — see `parity/Toast.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative commands: Show:<intent>|<title>|<body>[|<timeoutMs>[|<toastId>]] (escape a literal | as \| and \ as \\), Dismiss:<toastId>, DismissAll. Send a different string each time (the control ignores a repeat of the previous string). |
| Position | Enum | input | no | Where toasts stack. |
| OffsetHorizontal | Whole.None | input | no | Horizontal offset in px from the position edge. |
| OffsetVertical | Whole.None | input | no | Vertical offset in px from the position edge. |
| Limit | Whole.None | input | no | Maximum visible toasts (extra ones queue). 0 = no limit. |
| DefaultTimeout | Whole.None | input | no | Auto-dismiss timeout in ms used when a Show command gives none. Negative = never auto-dismiss. |
| PauseOnHover | TwoOptions | input | no | Pause the auto-dismiss timer while the pointer is over a toast. |
| PauseOnWindowBlur | TwoOptions | input | no | Pause the auto-dismiss timer while the browser window is blurred. |
| Politeness | Enum | input | no | Screen-reader narration; auto = derived from the toast intent. |
| Inline | TwoOptions | input | no | Render toasts inside the control instead of a portal on document.body. |
| Appearance | Enum | input | no | Background appearance applied to every toast shown by this control. |
| ShowDismiss | TwoOptions | input | no | Adds a dismiss link to each toast. |
| DismissLabel | SingleLine.Text | input | no | Label of the dismiss link (default 'Dismiss'). |
| LastToastId | SingleLine.Text | output | no | Id of the most recently shown toast. |
| ToastCount | Whole.None | output | no | Number of toasts shown or queued and not yet dismissed. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Item key involved in the most recent event. |
| EventValue | SingleLine.Text | output | no | Value involved in the most recent event. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnDismiss | event | Raised once when a toast is dismissed (user, timeout or command); EventKey = toast id. |


## InputEvent commands

- `Show:<intent>|<title>|<body>[|<timeoutMs>[|<toastId>]]`: Shows a toast.
- `Dismiss:<toastId>`: Dismisses one toast.
- `DismissAll`: Dismisses every toast of this control.
- `Pause:<toastId>`: Pauses the auto-dismiss timer of one toast.
- `Play:<toastId>`: Resumes the auto-dismiss timer of one toast.

## Parity

Status: verified · Bundle tier: none

Verified against installed react-toast .d.ts/lib. Real exports: Toast, ToastTitle (slots root/media/action), ToastBody (root/subtitle), ToastFooter, ToastTrigger, Toaster, useToastController(toasterId) -> {dispatchToast, dismissToast, dismissAllToasts, updateToast, pauseToast, playToast}. ToasterProps = {position, offset, limit, pauseOnHover, pauseOnWindowBlur, timeout, priority, toasterId, shortcuts, announce, inline, mountNode}; ToastPosition = top-end|top-start|bottom-end|bottom-start|top|bottom; ToastIntent = info|success|error|warning; ToastPoliteness = assertive|polite. ToastProps.appearance is BackgroundAppearanceContextValue ('inverted'|'brand'|undefined) per @fluentui/react-toast@9.8.6 (re-verified against the live .d.ts, resolving the earlier UNVERIFIED note on which styles it drives): both real values are exposed as the new control-level Appearance property, applied to every toast this control instance dispatches (Fluent's appearance is per-Toast, not per-Toaster; this control chose one setting per instance rather than per-command to keep the InputEvent grammar unchanged). pauseToast(toastId)/playToast(toastId) (confirmed on useToastController's real return type) are exposed as the Pause/Play InputEvent commands, pausing/resuming a toast's own auto-dismiss timer; updateToast stays unmapped (see its unmappedProps entry). A PCF control cannot call useToastController imperatively, so a small React component (ToastHost) calls the hook, owns a per-instance unique toasterId and exposes dispatch/dismiss to the control; commands arriving before the host mounts are queued. COMMAND GRAMMAR (InputEvent): `Show:<intent>|<title>|<body>[|<timeoutMs>[|<toastId>]]`, `Dismiss:<toastId>`, `DismissAll`, `Pause:<toastId>`, `Play:<toastId>`. Fields are separated by an unescaped `|`; to put a literal `|` in a field write `\|`, and a literal backslash as `\\`; any other backslash is kept as-is. Intent is info|success|warning|error (case-insensitive; empty/unknown = info). Empty timeout = DefaultTimeout; a negative timeout never auto-dismisses (Timer.js: timeout < 0 renders no timer). Show with both title and body empty is ignored. The InputEvent dedup guard ignores a command string identical to the previous one, so to show the same toast again the string must differ (e.g. pass a unique toastId such as Text(Now(), "hhmmssfff")); a supplied toastId is also how Power Fx can later Dismiss a specific toast. Generated ids are `t<instance>-<n>`. A toast is counted in ToastCount from dispatch (including ones queued by Limit) until its status becomes dismissed/unmounted; OnDismiss fires once per toast (user dismiss, timeout or command) with EventKey = toast id. PORTAL CAVEAT: Toaster renders its toasts in a Portal on document.body (mountNode unset), so they are positioned against the browser viewport/app window, NOT the control rectangle, and take their theme from the nearest FluentProvider of the host's document (platform library theme); Inline=true renders them inside the control (Toaster `inline` => position:absolute) so they are clipped/placed by the control bounds instead. The 'Dismiss' action is a ToastTrigger-wrapped Link inside ToastTitle's action slot. Fluent 2 guidance site was not consultable (DNS-blocked), so divergence vs. guidance was not assessed.

## Unmapped Fluent props

- `ToastFooter / ToastTitle media / ToastBody subtitle`: Free-form child slots are not expressible; only title + body + dismiss link.
- `Toast actions (custom ToastTrigger buttons)`: Arbitrary action children not expressible; only the built-in dismiss link.
- `updateToast`: Takes a JSX content slot (ToastUpdateOptions) to change a live toast's rendered content; not flat-expressible. pauseToast/playToast are exposed as Pause/Play commands instead.
- `Toaster toasterId`: Generated per instance so several Toast controls never share toasts.
- `Toaster mountNode`: A DOM node cannot be passed from Power Apps; use Inline to keep toasts inside the control.
- `Toaster priority`: Not exposed.
- `Toaster shortcuts / announce`: Function props are not expressible in PCF.
- `Toast status callbacks (onStatusChange)`: Consumed internally to drive ToastCount/OnDismiss.

---
Generated from `specs/Toast.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
