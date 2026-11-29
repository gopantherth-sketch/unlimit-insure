# Design critique · live public pages · 2026-11-29 (UNL#59)

Goal (Nithi): "improve our design so it looks like a production version, and ready for marketing". Reviewed live https://unlimitinsure.com at 390 px (phone) and 1440 px (desktop): home, /advisor, /insurance, /insurance/honda/honda-city, /lab, /lab/insurance-types, /claims, /shop. Screenshots: `before/` (made with `tests/e2e/screens.mjs`). axe on 38 page/width pairs: 0 violations, no overflow, no page errors.

Limits that stay: real people, cars and places are Nithi's own photos (rows 18/33/38); no insurer logos (row 21); no invented facts (`[รอข้อมูล]`); no stack change.

## Overall impression

The base is solid: one clear blue/white palette, strong Prompt headings, LINE-first actions, honest disclaimers, clean accessibility. What makes it read as "prototype" is not the brand but the finish: too many equal-weight CTAs on the homepage, two competing English taglines, thin inner pages with empty space or repeated icons, one very long claims page, and Thai text set with English letter-spacing.

## Usability

| Finding | Severity | Recommendation |
|---|---|---|
| Homepage repeats the LINE + phone button pair 5 times (hero form, LINE band, scenario card, lifestyle band, closing panel) plus the header, footer and phone bar. Nothing stands out because everything asks the same thing | 🟡 Moderate | Keep the full pair in 3 places (hero form, LINE band, closing panel). Scenario card and lifestyle band get one quiet text link |
| `/claims` shows all 7 scenarios fully open: ~7,600 px of steps on desktop, much more on phones. Someone at an accident has to scroll past 6 scenarios | 🔴 Critical (for a claims page) | Chips at the top switch one scenario panel at a time (same pattern as the homepage scenario picker), with each scenario still reachable by `#anchor` |
| `เกี่ยวกับเรา` in the header goes to `/#why`, a homepage section, not a page. A production insurance site needs an About page (who we are, licences, how we are paid) | 🟡 Moderate | Separate row: needs owner facts; `[รอข้อมูล]` until then. Not in this batch |
| `/advisor` on desktop: the contact card fills the left half and the right half under the chat preview is empty | 🟢 Minor | Contact card and chat preview side by side in one row; "what happens next" steps under them |

## Visual hierarchy

- **What draws the eye first (home, desktop):** the script "Drive With Confidence" over the photo, then the H1. The H1 should win. On phones the photo comes first and the H1 starts ~380 px down.
- **Reading flow:** hero → quick form → feature row → LINE band works. After that, the lifestyle band (photo + one sentence + button) and "สิ่งที่เราสัญญา" repeat ideas already made in "ทำไมต้อง Unlimit".
- **Emphasis:** the eyebrow "DRIVE A BETTER TOMORROW" and the script accent say two different English taglines in the same hero. One is enough (the script is the owner's choice, D6).

## Consistency

| Element | Issue | Recommendation |
|---|---|---|
| Eyebrow | Thai eyebrows get the English 0.18em letter-spacing (`ร้านค้า UNLIMIT` on /shop): Thai with tracking breaks apart and is harder to read | Eyebrow tracking only for Latin text; Thai eyebrows without tracking |
| Icons | Car-model page: the 3 consideration cards all use the same shield icon. Insurance index: every brand card has the same car icon | One icon per idea (age → calendar, repair → wrench, excess → wallet). Brand cards: initial monogram, no fake logos |
| Card heights | `/insurance` brand cards stretch to the tallest in the row, leaving big empty boxes (GWM, Isuzu, Tesla) | Masonry-like columns or let cards size to content |
| Text | `ประกันรถ MG MG ZS EV`: brand name doubled when the model name already starts with it | Don't repeat the brand when the model name starts with it |
| Buttons | Pills and rounded-xl buttons mix on the same page (hero CTA rounded-xl, "ดูเพิ่มเติม" rounded-lg, footer LINE rounded-lg) | One radius for buttons (rounded-xl), pills only for chips |
| Shop photos | Sponge photo sits on a wash tile; cloth photo is a supplier ad (cut-off text, "100% premium" badge, watermark) filling the frame | Needs Nithi's plain cloth photo (O12, row 38). Meanwhile both images `object-contain` on the same wash tile |

## Accessibility

- **Colour contrast:** axe passes on every page. Grey meta text (`navy-400` 13 px) is close to the limit on the wash background; keep it to `navy-500` there.
- **Touch targets:** pass (44 px rule from row 4). Scenario chips on the homepage are ~36 px tall on phones; raise to 44.
- **Text readability:** body 16–17 px is good. Card body text in "ทำไมต้อง Unlimit" and "สิ่งที่เราสัญญา" is 14 px grey on white; 15–16 px reads better for Thai.
- **Alt text:** decorative photos have empty alt; shop photos use the product name. OK.

## What works well

- One palette, used with restraint: brand blue for action, LINE green only for LINE, navy text.
- Prompt + IBM Plex Sans Thai is a strong, readable pairing; headings have character.
- LINE-first contact model is clear and honest ("ไม่บังคับซื้อ", no hidden phone capture).
- Lab cards with real photos now look like a real publication.
- Footer broker and licence lines build trust; disclaimers are present but quiet.
- Clean build: no overflow, no errors, axe clean, fast.

## Priority recommendations (this batch, row 59)

1. **Homepage focus:** one English tagline in the hero (drop the eyebrow, keep the script), H1 first on phones, LINE pair in 3 places only, scenario chips 44 px. Why: the first screen decides whether it reads as a product.
2. **Claims page as a switcher:** one scenario at a time, chips + anchors. Why: the most stressful page is the longest.
3. **Consistency pass:** Thai eyebrows without tracking, one icon per idea, one button radius, card heights, `MG MG` fix, 15–16 px card body text.
4. **Inner pages fill their space:** advisor layout row, model pages with distinct icons, shop images on one tile style.
5. **Not in this batch (need Nithi):** About page facts, advisor portrait (row 18/33), plain cloth photo (O12), Lab article page photo/date/related links (row 54), Lab order (row 55).
