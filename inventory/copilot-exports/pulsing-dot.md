# @fluentui-copilot/pulsing-dot `v0.1.2`

[← Back to index](./README.md)

Source: `node_modules/@fluentui-copilot/pulsing-dot/dist/index.d.ts`

| Export | Kind | Description | Signature |
| --- | --- | --- | --- |
| `DEFAULT_BASE_URL` | Export | Export from @fluentui-copilot/pulsing-dot. | `export declare const DEFAULT_BASE_URL = "https://res-1.cdn.office.net/files/fabric-cdn-prod_20251107.003/assets/animations/pulsingdot/";` |
| `DEFAULT_FILE_URL` | Export | Export from @fluentui-copilot/pulsing-dot. | `export declare const DEFAULT_FILE_URL = "pulsing-dot.min.js";` |
| `initializePulsingDotCustomProperties` | Export | Export from @fluentui-copilot/pulsing-dot. | `export declare const initializePulsingDotCustomProperties: (targetWindow: Window \| undefined) => void;` |
| `pulsingDot` | Export | Export from @fluentui-copilot/pulsing-dot. | `export declare const pulsingDot: (target: HTMLElement) => FallbackAnimationReturn;` |
| `pulsingDotAnimationTokens` | Design token / theme | Design token / theme value used by @fluentui-copilot/pulsing-dot. | `export declare const pulsingDotAnimationTokens: { … }` |
| `PulsingDotPaintWorklet` | Class | Class exported by @fluentui-copilot/pulsing-dot. | `export declare class PulsingDotPaintWorklet { … }` |
| `pulsingDotTokens` | Design token / theme | Design token / theme value used by @fluentui-copilot/pulsing-dot. | `export declare const pulsingDotTokens: { … }` |

## Field details

#### `pulsingDotAnimationTokens` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `circles` | { '0%': { '--fai-chain-of-thought-latency-opacity-1': string; '--fai-chain-of-thought-latency-scale-1': string; '--fai-chain-of-thought-latency-x-position-1': string; '--fai-chain-of-thought-latency-opacity-2': string; '--fai-chain-of-thought-latency-scale-2': string; '--fai-chain-of-thought-latency-x-position-2': string; '--fai-chain-of-thought-latency-opacity-3': string; '--fai-chain-of-thought-latency-scale-3': string; '--fai-chain-of-thought-latency-x-position-3': string; }; '16.67%': { '--fai-chain-of-thought-latency-opacity-1': string; '--fai-chain-of-thought-latency-scale-1': string; '--fai-chain-of-thought-latency-x-position-1': string; '--fai-chain-of-thought-latency-opacity-2': string; '--fai-chain-of-thought-latency-scale-2': string; '--fai-chain-of-thought-latency-x-position-2': string; '--fai-chain-of-thought-latency-opacity-3': string; '--fai-chain-of-thought-latency-scale-3': string; '--fai-chain-of-thought-latency-x-position-3': string; }; '33.33%': { '--fai-chain-of-thought-latency-opacity-1': string; '--fai-chain-of-thought-latency-scale-1': string; '--fai-chain-of-thought-latency-x-position-1': string; '--fai-chain-of-thought-latency-opacity-2': string; '--fai-chain-of-thought-latency-scale-2': string; '--fai-chain-of-thought-latency-x-position-2': string; '--fai-chain-of-thought-latency-opacity-3': string; '--fai-chain-of-thought-latency-scale-3': string; '--fai-chain-of-thought-latency-x-position-3': string; }; '50%': { '--fai-chain-of-thought-latency-opacity-1': string; '--fai-chain-of-thought-latency-scale-1': string; '--fai-chain-of-thought-latency-x-position-1': string; '--fai-chain-of-thought-latency-opacity-2': string; '--fai-chain-of-thought-latency-scale-2': string; '--fai-chain-of-thought-latency-x-position-2': string; '--fai-chain-of-thought-latency-opacity-3': string; '--fai-chain-of-thought-latency-scale-3': string; '--fai-chain-of-thought-latency-x-position-3': string; }; '66.67%': { '--fai-chain-of-thought-latency-opacity-1': string; '--fai-chain-of-thought-latency-scale-1': string; '--fai-chain-of-thought-latency-x-position-1': string; '--fai-chain-of-thought-latency-opacity-2': string; '--fai-chain-of-thought-latency-scale-2': string; '--fai-chain-of-thought-latency-x-position-2': string; '--fai-chain-of-thought-latency-opacity-3': string; '--fai-chain-of-thought-latency-scale-3': string; '--fai-chain-of-thought-latency-x-position-3': string; }; '83.33%': { '--fai-chain-of-thought-latency-opacity-1': string; '--fai-chain-of-thought-latency-scale-1': string; '--fai-chain-of-thought-latency-x-position-1': string; '--fai-chain-of-thought-latency-opacity-2': string; '--fai-chain-of-thought-latency-scale-2': string; '--fai-chain-of-thought-latency-x-position-2': string; '--fai-chain-of-thought-latency-opacity-3': string; '--fai-chain-of-thought-latency-scale-3': string; '--fai-chain-of-thought-latency-x-position-3': string; }; '100%': { '--fai-chain-of-thought-latency-opacity-1': string; '--fai-chain-of-thought-latency-scale-1': string; '--fai-chain-of-thought-latency-x-position-1': string; '--fai-chain-of-thought-latency-opacity-2': string; '--fai-chain-of-thought-latency-scale-2': string; '--fai-chain-of-thought-latency-x-position-2': string; '--fai-chain-of-thought-latency-opacity-3': string; '--fai-chain-of-thought-latency-scale-3': string; '--fai-chain-of-thought-latency-x-position-3': string; }; } | No |  |  |

#### `PulsingDotPaintWorklet` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `width` | number | No |  |  |
| `height` | number | No |  |  |

#### `pulsingDotTokens` fields

| Field | Type | Optional | Default | Description |
| --- | --- | --- | --- | --- |
| `animationDuration` | string | No |  |  |
| `animationIterationCount` | string | No |  |  |
| `animationTimingFunction` | string | No |  |  |
| `backgroundImage` | string | No |  |  |
| `colorStop1` | string | No |  |  |
| `colorStop2` | string | No |  |  |
| `circle1GradientColor1` | string | No |  |  |
| `circle1GradientColor2` | string | No |  |  |
| `circle2GradientColor1` | string | No |  |  |
| `circle2GradientColor2` | string | No |  |  |
| `circle3GradientColor1` | string | No |  |  |
| `circle3GradientColor2` | string | No |  |  |
| `circle1GradientColorHC1` | string | No |  |  |
| `circle1GradientColorHC2` | string | No |  |  |
| `circle2GradientColorHC1` | string | No |  |  |
| `circle2GradientColorHC2` | string | No |  |  |
| `circle3GradientColorHC1` | string | No |  |  |
| `circle3GradientColorHC2` | string | No |  |  |
