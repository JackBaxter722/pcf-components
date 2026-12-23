// Loads tools/screenshots/harness.html for each fixture in fixtures.tsx (via a ?control= query
// param the bundle itself reads) and screenshots the rendered control into docs/screenshots.
import path from "node:path";
import { fileURLToPath } from "node:url";
import fs from "node:fs";
import { createRequire } from "node:module";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
// Playwright isn't a repo dependency; this tool expects it available globally (as it is in the
// Claude Code cloud sandbox this was authored in, at /opt/node-tools/node_modules/playwright).
// Falls back to a normal resolution in case it's ever added to the repo's own node_modules.
const req = createRequire(import.meta.url);
let chromium;
for (const candidate of ["playwright", "/opt/node-tools/node_modules/playwright"]) {
    try {
        ({ chromium } = req(candidate));
        break;
    } catch {
        // try the next candidate
    }
}
if (!chromium) {
    throw new Error("Could not resolve the 'playwright' package. Install it (npm i -D playwright) and retry.");
}
const harnessPath = path.join(__dirname, "harness.html");
const outDir = path.join(__dirname, "..", "..", "docs", "screenshots");
fs.mkdirSync(outDir, { recursive: true });

const only = process.argv.slice(2);

// Some controls (Combobox, Dropdown, Menu, Popover, TeachingPopover, DatePicker...) open a popup
// that Fluent positions with an absolutely-positioned or portaled element, which getBoundingClientRect
// on #root alone would not include. Instead of screenshotting #root, compute the union of #root's box
// with any visible popup surface on the page, and clip a full-page screenshot to that union.
const POPUP_SELECTORS = [
    ".fui-PopoverSurface",
    ".fui-MenuPopover",
    ".fui-Listbox",
    '[role="listbox"]',
    '[role="menu"]',
    '[role="dialog"]',
    ".fui-ToasterContainer",
    ".fui-Toast",
    ".fui-DatePicker__callout",
    ".fui-Calendar",
].join(",");

async function computeClip(page) {
    const box = await page.evaluate((selectors) => {
        const root = document.getElementById("root");
        const rootRect = root.getBoundingClientRect();
        const popups = Array.from(document.querySelectorAll(selectors))
            .map((el) => el.getBoundingClientRect())
            .filter((r) => r.width > 0 && r.height > 0);

        // A popup far from #root (e.g. a fixed-position Toaster in a corner, with an empty, invisible
        // #root) is its own subject; one near #root (a trigger's open dropdown/menu/popover) belongs
        // in the same shot as #root. "Near" = the gap between the boxes is small.
        const gap = (a, b) => {
            const dx = Math.max(a.left - b.right, b.left - a.right, 0);
            const dy = Math.max(a.top - b.bottom, b.top - a.bottom, 0);
            return Math.sqrt(dx * dx + dy * dy);
        };
        const near = popups.filter((p) => gap(rootRect, p) < 80);
        const rects = near.length ? [rootRect, ...near] : popups.length ? popups : [rootRect];

        const left = Math.min(...rects.map((r) => r.left));
        const top = Math.min(...rects.map((r) => r.top));
        const right = Math.max(...rects.map((r) => r.right));
        const bottom = Math.max(...rects.map((r) => r.bottom));
        return { left, top, right, bottom };
    }, POPUP_SELECTORS);
    const pad = 4;
    return {
        x: Math.max(0, box.left - pad),
        y: Math.max(0, box.top - pad),
        width: box.right - box.left + pad * 2,
        height: box.bottom - box.top + pad * 2,
    };
}

const browser = await chromium.launch();
const page = await browser.newPage({ deviceScaleFactor: 2, viewport: { width: 1400, height: 1000 } });
await page.goto(`file://${harnessPath}`);
const names = await page.evaluate(() => window.listFixtures());
const targets = only.length ? names.filter((n) => only.includes(n)) : names;

console.log(`Capturing ${targets.length} control(s): ${targets.join(", ")}`);

for (const name of targets) {
    await page.goto(`file://${harnessPath}?control=${encodeURIComponent(name)}`);
    await page.waitForFunction(() => window.__RENDERED__ === true, { timeout: 10000 });
    // Some controls (Drawer, Nav) animate open via the Web Animations API, which CSS
    // `transition: none` cannot suppress; give that entrance animation time to settle.
    await page.waitForTimeout(400);
    const clip = await computeClip(page);
    const outPath = path.join(outDir, `${name}.png`);
    await page.screenshot({ path: outPath, clip });
    console.log(`  wrote ${outPath}`);
}

await browser.close();
