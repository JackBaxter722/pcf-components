# @fluentui-copilot/flair `v0.5.1`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/flair/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `DEFAULT_BASE_URL` | Export | Export from @fluentui-copilot/flair. | `export declare const DEFAULT_BASE_URL = "https://res-1.cdn.office.net/files/fabric-cdn-prod_20240228.001/assets/animations/flair/";` |
| `DEFAULT_FILE_URL` | Export | Export from @fluentui-copilot/flair. | `export declare const DEFAULT_FILE_URL = "flair.min.js";` |
| `Flair` | Class | Class exported by @fluentui-copilot/flair. | `export declare class Flair { … }` |
| `flair` | Export | Export from @fluentui-copilot/flair. | `export declare const flair: (target: HTMLElement) => ReturnType<typeof fallbackPaintAnimation>;` |
| `flairAnimationTokens` | Design token / theme | Design token / theme value used by @fluentui-copilot/flair. | `export declare const flairAnimationTokens: { … }` |
| `flairTokens` | Design token / theme | Design token / theme value used by @fluentui-copilot/flair. | `export declare const flairTokens: Tokens;` |
| `initializeFlairCustomProperties` | Export | Initializes the CSS custom properties needed for Flair | `export declare const initializeFlairCustomProperties: (targetWindow: Window \| undefined) => void;` |

## Field details

#### `Flair` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `width` | number | No |  |  |
| `height` | number | No |  |  |

#### `flairAnimationTokens` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `angleAnimation` | Omit<string \| GriffelResetAnimation \| GriffelResetAnimation[] \| undefined, "string" \| "undefined"> | No |  |  |
| `color1Animation` | { [x: string]: { '--fai-flair-color-1': string; }; } | No |  |  |
| `color2Animation` | { [x: string]: { '--fai-flair-color-2': string; }; } | No |  |  |
| `color3Animation` | { [x: string]: { '--fai-flair-color-3': string; }; } | No |  |  |
| `colorHC1Animation` | { [x: string]: { '--fai-flair-color-1': string; }; } | No |  |  |
| `colorHC2Animation` | { [x: string]: { '--fai-flair-color-2': string; }; } | No |  |  |
| `colorHC3Animation` | { [x: string]: { '--fai-flair-color-3': string; }; } | No |  |  |
