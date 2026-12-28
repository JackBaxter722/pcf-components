# Dialog

Wraps Fluent UI v9 Dialog (DialogSurface/DialogBody/DialogTitle/DialogContent/DialogActions) as a controlled modal/non-modal/alert confirm dialog. Open state is exposed as IsOpen and driven by Open/InputEvent, same pattern as Drawer/Popover/TeachingPopover.

![Dialog screenshot](../../../docs/screenshots/Dialog.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: components-dialog--default, components-dialog--non-modal, components-dialog--alert, components-dialog--controlled-dialog — see `parity/Dialog.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| InputEvent | SingleLine.Text | input | no | Imperative command channel: Open, Close, Toggle. |
| Open | TwoOptions | input | no | Controlled open state. Applied when the value changes; IsOpen reflects the live state. |
| ModalType | Enum | input | no | modal: rest of the page dimmed and inert. non-modal: rest of the page stays interactive. alert: like modal, but cannot be dismissed by Escape or a backdrop click. |
| Title | SingleLine.Text | input | no | Dialog title. |
| Body | SingleLine.Text | input | no | Dialog message body. |
| ConfirmLabel | SingleLine.Text | input | no | Label of the confirm action (default 'OK'). |
| ShowCancel | TwoOptions | input | no | Shows a secondary cancel action next to confirm. |
| CancelLabel | SingleLine.Text | input | no | Label of the cancel action (default 'Cancel'). |
| ConfirmAppearance | Enum | input | no | Fluent Button appearance applied to the confirm action. |
| FluidActions | TwoOptions | input | no | Stretches the confirm/cancel actions to fill the dialog's width, stacked on narrow screens. |
| IsOpen | TwoOptions | output | no | True while the dialog is open. |
| EventName | SingleLine.Text | output | no | Name of the most recently raised event. |
| EventKey | SingleLine.Text | output | no | Short key for the most recent event: confirm, cancel, or dismiss. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnConfirm | event | Raised when the confirm action is pressed. The dialog closes; EventKey = 'confirm'. |
| OnCancel | event | Raised when the cancel action is pressed. The dialog closes; EventKey = 'cancel'. |
| OnDismiss | event | Raised when the dialog is dismissed via Escape or a backdrop click (not available when ModalType is alert). The dialog closes; EventKey = 'dismiss'. |


## InputEvent commands

- `Open`: Opens the dialog.
- `Close`: Closes the dialog (does not raise OnCancel/OnDismiss).
- `Toggle`: Toggles the dialog.

## Parity

Status: verified · Bundle tier: none

Verified against the installed react-dialog .d.ts. Real exports used: Dialog (open, onOpenChange, modalType: 'modal'|'non-modal'|'alert'), DialogSurface, DialogBody, DialogTitle, DialogContent, DialogActions, plus Button for the confirm/cancel actions. DialogSurface renders via a Portal on document.body (DialogSurfaceProps picks PortalProps.mountNode) same as Toast, so like Toast it is positioned against the browser viewport, not the control rectangle - this is expected/correct for a modal, unlike Drawer where OverlayDrawer was excluded for the same reason. modalType='alert' cannot be dismissed via Escape or a backdrop click (Fluent enforces this), so OnDismiss only fires for modal/non-modal; Confirm/Cancel buttons always work regardless of modalType. DialogTrigger is not used: the control is always in the 'children is only DialogSurface, state fully controlled' shape documented on DialogProps, matching how Power Fx drives Open from outside rather than from a trigger child. Fluent 2 guidance site was not consultable (DNS-blocked), so divergence vs. guidance was not assessed. Follow-up pass re-checking Dialog against every real story in the current index.stories.tsx barrel (several were added since the prior audit). FluidActions.stories.tsx confirmed DialogActions has a real fluid prop (default false, per useDialogActions.js) that stretches the confirm/cancel buttons to fill the dialog's width and stacks them on narrow screens - added as a plain FluidActions boolean. DialogActions also has a real position ('start'|'end', default 'end') prop; left unmapped since this control's actions are always a fixed confirm+cancel footer and 'start' would place them oddly above the content, not a case Power Fx callers need. BackdropAppearance/ScrollingLongContent/KeepRenderedInTheDOM/ NoFocusableElement/ChangeFocus/TriggerOutsideDialog/CustomTrigger/WithForm/TitleCustomAction/TitleNoAction/Confirmation/MotionCustom were all checked and are either already-documented unmapped slot/trigger/motion concerns (see unmappedProps) or guidance already covered (NoFocusableElement, Confirmation's 'at most one confirm action' pattern - already how this control always renders).

## Unmapped Fluent props

- `DialogTrigger`: Not used; the control is always state-controlled from Open/InputEvent instead of an in-canvas trigger child.
- `DialogBody/DialogContent/DialogActions children`: Arbitrary child slots are not expressible in PCF; content is Title + Body text plus the two fixed confirm/cancel actions.
- `DialogSurface backdrop slot / DialogSurfaceSlots.backdropMotion / DialogSlots.surfaceMotion`: Custom backdrop elements and motion slot props are not expressible in PCF.
- `DialogSurface mountNode`: A DOM node cannot be passed from Power Apps; the dialog always portals to document.body, same as Toast.
- `inertTrapFocus / unmountOnClose`: Not exposed; kept at Fluent's defaults (false / true).
- `DialogTitle action slot (built-in close button on non-modal)`: Fluent renders this automatically for modalType='non-modal'; not independently configurable here.
- `DialogActions position ('start'|'end')`: Real prop, but this control's fixed confirm+cancel footer has no case where 'start' (above the content) reads better than Fluent's own default 'end'.

---
Generated from `specs/Dialog.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
