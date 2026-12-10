# @fluentui-copilot/react-flair `v0.6.2`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/react-flair/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `FlairHook` | Type | Type from @fluentui-copilot/react-flair. | `export declare type FlairHook = (options?: FlairOptions) => FlairProps;` |
| `FlairProps` | Props type | Props type for the `Flair` component. | `export declare type FlairProps = { … }` |
| `useFallbackFlair` | React hook | React hook exported by @fluentui-copilot/react-flair. | `export declare const useFallbackFlair: FlairHook;` |
| `useFlair` | React hook | React hook exported by @fluentui-copilot/react-flair. | `export declare const useFlair: FlairHook;` |
| `useHoudiniFlair` | React hook | React hook exported by @fluentui-copilot/react-flair. | `export declare const useHoudiniFlair: FlairHook;` |

## Field details

#### `FlairProps` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `style` | React_2.CSSProperties | Yes |  | Style to apply to the flair element. |
| `className` | string | No |  | Class name to apply to the flair element. |
| `play` | () => void | No |  | Play the flair animation. |
| `targetRef` | React_2.MutableRefObject<any \| null> \| ((node: HTMLElement \| null) => void) | No |  | React ref for the flair element. |


## Additional documented internals

_JSDoc comments found in the file that aren't attached to an exported member above — non-exported helper types, union-member fields, overload branches, etc._

| Line | Declares | Description |
| --- | --- | --- |
| 6 | `baseUrl?: string;` | Base URL when loading a Flair PaintWorklet. |
| 10 | `fileName?: string;` | Name of the Flair PaintWorklet file (e.g., "Flair.min.js"). |
