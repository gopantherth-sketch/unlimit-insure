# Design system audit · 2026-11-29 (UNL#59)

Checked `design/design-system.md` against `tailwind.config.ts`, `app/globals.css`, `components/ui/button.ts` and every `app/` + `components/` file. No new brand: the palette, fonts and logo stay as they are.

## Summary

**Tokens:** colour, radius, shadow and font families are tokens and are used. **Score: 72/100.** The gaps are in the type scale, the button shape and the eyebrow.

## Token coverage

| Category | Defined | Off-token values found |
|---|---|---|
| Colour | brand 50–900, navy 50–900, canvas, wash, line, success, warning, danger | 6 hex in components, all deliberate: Facebook blue (2, footer icon), LINE chat bubble colours (2, decorative preview), theme colour and global-error page (2). OK |
| Type size | only `xs` = 13 px overridden | **24 different arbitrary sizes** (`text-[15px]` ×47, `[22px]` ×17, `[17px]` ×14 … `[11px]` ×5, `[19px]`, `[21px]`). No named scale, so headings drift between pages |
| Radius | `card` 20, `xl2` 24, Tailwind `xl` 12 / `2xl` 16 / `full` | `rounded-lg` ×6 (off-system) |
| Shadow | `card`, `lift`, `float` | none |

## Components

| Component | Issue | Decision |
|---|---|---|
| Button | 49 calls render pills (default), 28 pass `rounded-xl`. Same page mixes both (homepage hero CTA vs "ดูเพิ่มเติม") | **Buttons are `rounded-xl` by default.** Pills only for chips, tags and segmented filters |
| Eyebrow | `.eyebrow` = 12 px uppercase, 0.24em tracking. Applied to Thai (`ร้านค้า UNLIMIT`, car brand) it spaces Thai letters apart; 3 places force 11 px | Eyebrow tracking for Latin only; Thai eyebrows `tracking-normal`. Never below 12 px |
| Small text | 11 px chips (`เร็ว ๆ นี้`, "My Car", wizard eyebrow) break the 13 px Thai minimum | 12 px for Latin micro-labels, 13 px for Thai |

## Priority actions (step 3)

1. Button default shape → `rounded-xl`; remove the per-call `rounded-xl` noise.
2. Eyebrow: no tracking on Thai; drop the forced 11 px.
3. Named type steps (below) for new and touched code; move the one-off sizes on the pages this batch touches.
