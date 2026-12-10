# @fluentui-copilot/react-announce `v0.5.12`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-announce/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `AnnounceFn` | Type | Type from @fluentui-copilot/react-announce. | `export declare type AnnounceFn = (message: string, options?: AnnounceOptions) => void;` |
| `AnnounceOptions` | Type | Type from @fluentui-copilot/react-announce. | `export declare type AnnounceOptions = { … }` |
| `LiveMessage` | Type | Type from @fluentui-copilot/react-announce. | `export declare type LiveMessage = { … }` |
| `useAnnounce` | React hook | Create the state required to render Announce. The returned state can be modified with hooks such as useAnnounceStyles_unstable, before being passed to renderAnnounce_unstable. | `export declare const useAnnounce: () => AnnounceFn;` |

## Field details

#### `AnnounceOptions` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `alert` | boolean | Yes |  |  |
| `priority` | number | Yes |  |  |
| `batchId` | string | Yes |  |  |

#### `LiveMessage` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `message` | string | No |  |  |
| `createdAt` | number | No |  |  |
| `priority` | number | No |  |  |
| `batchId` | string | Yes |  |  |
