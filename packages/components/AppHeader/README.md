# AppHeader

App-level top bar: menu toggle, app title, optional search box, notifications bell with count, and a user avatar/name.

![AppHeader screenshot](../../../docs/screenshots/AppHeader.png)

Family: Components · Template: field · Fluent delivery: platform

Storybook parity: not yet mapped — see `parity/AppHeader.json`.

## Properties

| Name | Type | Usage | Required | Description |
|---|---|---|---|---|
| Title | SingleLine.Text | input | yes | App/brand title. |
| ShowMenuButton | TwoOptions | input | no | Shows a menu-toggle button (raises OnMenuToggle; wire it to your own Nav control's visibility). |
| ShowSearch | TwoOptions | input | no | Shows the search box. |
| SearchValue | SingleLine.Text | bound | no | The search box's bound text value. |
| SearchPlaceholder | SingleLine.Text | input | no | Search box placeholder text. |
| ShowNotifications | TwoOptions | input | no | Shows the notifications bell. |
| NotificationCount | Whole.None | input | no | Badge count on the bell; 0 hides the badge (the bell itself still shows when ShowNotifications is true). |
| ShowUser | TwoOptions | input | no | Shows the user avatar and name. |
| UserDisplayName | SingleLine.Text | input | no | User's display name; drives both the shown text and the avatar's initials. |
| AutoWidth | Whole.None | output | no | Rendered width of the control in pixels (responsive: follows the allocated width). |
| AutoHeight | Whole.None | output | no | Rendered content height of the control in pixels. |

## Events

| Name | Manifest element | Description |
|---|---|---|
| OnMenuToggle | event | Raised when the menu-toggle button is pressed. |
| OnChange | common-event | Raised on every keystroke in the search box (see SearchValue). |
| OnSearchSubmit | event | Raised when Enter is pressed in the search box. |
| OnNotificationsClick | event | Raised when the notifications bell is pressed. |
| OnUserClick | event | Raised when the user avatar/name is pressed. |


## Parity

Status: verified · Bundle tier: icons

Original composite control (no single Fluent Storybook story to verify against; storyIds is correctly empty), the app-shell counterpart to PageHeader (per-page, not app-level). Built from Avatar, Badge, Button, Input and typographyStyles against the published .d.ts (AvatarProps: name/image/color/shape/size - name drives the initials fallback when no image is provided; this control never sets image, since there is no image-upload property type in PCF, so the avatar always renders initials from UserDisplayName). Search uses Input's own contentBefore slot for the Search icon (verified in @fluentui/react-input's InputSlots) rather than a separate icon element. SearchValue is bound (same pattern as the Input control) and fires the reserved OnChange common event on every keystroke, matching Input's own behaviour; OnSearchSubmit is a separate custom event for Enter-key submission, since a search box's 'go' action is usually distinct from live-as-you-type filtering. MenuButton reuses a plain '☰' glyph (no Fluent hamburger icon exists in the shared curated icon registry, and adding one costs every icons-tier control per ADR-0003) - the same already-established workaround as MessageBar's '✕' dismiss glyph. Each of the three optional sections (search / notifications / user) is independently gated by its own Show* flag rather than inferred from empty values, so an app can show a disabled-looking empty notifications bell or a 0 count deliberately.

## Unmapped Fluent props

- `Avatar image`: No image-upload property type in PCF for a field-template control; the avatar always shows initials from UserDisplayName.
- `Notifications panel / user menu content`: Arbitrary dropdown content is not expressible in PCF; OnNotificationsClick/OnUserClick let Power Fx open its own panel or menu instead.

---
Generated from `specs/AppHeader.json` by `tools/generate.mjs`. Do not hand-edit the tables
above — edit the spec and regenerate.
