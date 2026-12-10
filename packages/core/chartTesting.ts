// Test-only helpers for the Fluent chart controls. Import this module BEFORE the control under test:
// it maps the ESM-only d3 packages to their UMD builds (jest.base.config.js does not transform
// node_modules ESM), then provides the jsdom polyfills the charts need (ResizeObserver, SVG measuring).

import * as path from 'path';

const D3_ESM_ONLY = [
  "d3-array", "d3-axis", "d3-color", "d3-format", "d3-hierarchy", "d3-interpolate",
  "d3-path", "d3-scale", "d3-selection", "d3-shape", "d3-time", "internmap",
];
for (const name of D3_ESM_ONLY) {
  jest.mock(name, () => jest.requireActual(path.join(path.dirname(require.resolve(name)), `${name}.js`)) as unknown);
}

export function installChartPolyfills(): void {
  const g = globalThis as unknown as Record<string, unknown>;
  if (!g.ResizeObserver) {
    g.ResizeObserver = class {
      observe(): void {
        // no-op
      }
      unobserve(): void {
        // no-op
      }
      disconnect(): void {
        // no-op
      }
    };
  }
  const proto = SVGElement.prototype as unknown as Record<string, unknown>;
  proto.getBBox ??= () => ({ x: 0, y: 0, width: 40, height: 12 });
  proto.getComputedTextLength ??= () => 40;
  proto.getTotalLength ??= () => 100;
  // The charts measure label widths with a 2d canvas context.
  HTMLCanvasElement.prototype.getContext = (() => ({
    font: '',
    measureText: (t: string) => ({ width: t.length * 6 }),
  })) as unknown as typeof HTMLCanvasElement.prototype.getContext;
  if (!window.matchMedia) {
    window.matchMedia = ((query: string) => ({
      matches: false,
      media: query,
      addEventListener: () => undefined,
      removeEventListener: () => undefined,
      addListener: () => undefined,
      removeListener: () => undefined,
    })) as unknown as typeof window.matchMedia;
  }
}
