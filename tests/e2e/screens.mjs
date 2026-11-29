// Full-page screenshots of the public pages at phone (390) and desktop (1440) width, for design
// reviews and before/after comparisons. Usage:
//   BASE_URL=https://unlimitinsure.com node tests/e2e/screens.mjs docs/design-review/2026-11-29/before
//   node tests/e2e/screens.mjs docs/design-review/2026-11-29/after        (local preview)
import { mkdirSync } from "node:fs";
import { B, launch } from "./_env.mjs";

const out = process.argv[2];
if (!out) throw new Error("usage: node tests/e2e/screens.mjs <out-dir>");
mkdirSync(out, { recursive: true });

const pages = [
  ["home", "/"],
  ["advisor", "/advisor"],
  ["insurance", "/insurance"],
  ["model", "/insurance/honda/honda-city"],
  ["lab", "/lab"],
  ["article", "/lab/insurance-types"],
  ["claims", "/claims"],
  ["shop", "/shop"],
];
const widths = [["phone", { width: 390, height: 844 }, 2], ["desktop", { width: 1440, height: 900 }, 1]];

const b = await launch();
for (const [label, viewport, deviceScaleFactor] of widths) {
  const ctx = await b.newContext({ viewport, deviceScaleFactor });
  for (const [name, path] of pages) {
    const p = await ctx.newPage();
    await p.goto(B + path, { waitUntil: "load" });
    await p.waitForLoadState("networkidle", { timeout: 5000 }).catch(() => {});
    // Load lazy images before the full-page capture.
    await p.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 500) { window.scrollTo(0, y); await new Promise((r) => setTimeout(r, 250)); }
      const wait = [...document.images].map((i) => (i.complete ? null : new Promise((r) => { i.onload = i.onerror = r; })));
      await Promise.race([Promise.all(wait), new Promise((r) => setTimeout(r, 4000))]);
      window.scrollTo(0, 0);
    });
    await p.waitForTimeout(800);
    await p.screenshot({ path: `${out}/${name}-${label}.png`, fullPage: true });
    console.log(`${out}/${name}-${label}.png`);
    await p.close();
  }
  await ctx.close();
}
await b.close();
