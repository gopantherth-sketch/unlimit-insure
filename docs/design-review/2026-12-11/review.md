# UI/UX review · live public pages · 2026-12-11

Reviewed live https://unlimitinsure.com (candidate `20261211-41691f8-1`) in the built-in browser at 390 × 844 (phone) and 1440 × 900 (desktop). Pages: `/`, `/advisor`, `/insurance`, `/insurance/byd/byd-dolphin`, `/lab`, `/lab/renewal-checklist`, `/lab/check-seller-licence`, `/lab/named-driver-someone-else`, `/claims`, `/shop`, `/shop/microfiber-short-350`, the "เกี่ยวกับเรา" link, plus 404s (`/nope-xyz`, `/lab/xyz-not-here`, `/insurance/byd/nope`, `/shop/nope`). No forms submitted, nothing signed in. Read first: `docs/design-review/2026-11-29/` (UNL#59), `design/design-system.md`, `docs/content-style-guide.md`, the UNL#64 shop findings (rows 65–69 in `CLEAR.md`).

Checked on the page (DOM scripts and screenshots): horizontal overflow, interactive elements under 44 px, text under 13 px, Thai text with letter-spacing, broken images, heading order, link targets. Screenshots were not saved to the repo.

Not checked: loading and error states that need a submit (advisor, shop order), real devices, dark mode (the site has none), keyboard-only pass, axe.

## 1. Summary

The 11-29 pass worked. The homepage is calmer, claims is a switcher, buttons, icons, eyebrows and card text follow the system, and no page scrolls sideways at 390 px. What hurts now is new. It comes from the daily Lab pipeline and from pages added after the design pass:

- Two of the three new articles show a **publish date in the future** (12 and 13 ธ.ค. 2569, seen on 11 ธ.ค.).
- Every **404 inside `/lab`, `/insurance` and `/shop` renders the header, main and footer twice**.
- **Lab photos repeat**: 17 cards share 11 images, and the three newest show the same two photos. Some of the images are AI-made, which the house rule no longer allows.
- **Trust is still thin.** There is no About page, and "เกี่ยวกับเรา" jumps to a homepage section. On phones the menu stays open over that section. The new article tells readers to check the seller's licence, but our own licence only appears in 13 px footer text.

Car-model pages, the most-searched pages on the site (row 70), end after two FAQ items with one link and no way onward.

What works: one palette used with restraint, Prompt headings, honest LINE-first actions, 44 px chips and buttons, the claims switcher, a clean phone layout with no overflow on any page reviewed, and article pages with a photo, a date and "อ่านต่อ" links.

## 2. Status of the 11-29 findings

| # | 11-29 finding | Status 12-11 | Seen |
|---|---|---|---|
| 1 | Homepage repeats LINE + phone pair 5 times | **Fixed** | `main` now has the pair twice (LINE band, closing panel), plus one quiet "ถามเรื่องนี้ทาง LINE" in the scenario card |
| 2 | `/claims` shows all 7 scenarios open | **Fixed** | 7 chips, 44 px tall, one panel at a time; phone page 4,477 px. Desktop: the 7th chip wraps alone onto a second line |
| 3 | "เกี่ยวกับเรา" goes to `/#why`; no About page | **Still open, worse on phones** | Header and footer still link `/#why`. On phones the menu stays open over the section after the tap (new finding 3) |
| 4 | `/advisor` desktop: right half empty | **Fixed** | Contact card and 3 steps side by side; chat preview top right |
| 5 | Script accent outshines the H1; H1 ~380 px down on phones | **Improved** | H1 is the strongest element on desktop. On phones the photo still comes first and the H1 starts ~320 px down |
| 6 | Two English taglines in the hero | **Fixed** | Eyebrow removed; only the script "Drive With Confidence" |
| 7 | Lifestyle band and "สิ่งที่เราสัญญา" repeat "ทำไมต้อง Unlimit" | **Still open** | Both sections unchanged; homepage is 8,186 px on phones |
| 8 | Thai eyebrows with English tracking | **Fixed** | No tracked Thai text found on any page reviewed |
| 9 | Same icon on sibling cards | **Fixed** | Model page: battery, plug, wrench. Brand cards: letter monogram |
| 10 | `/insurance` brand cards stretched to the tallest | **Fixed** | Cards size to content; desktop rows still leave gaps under short cards (acceptable) |
| 11 | `ประกันรถ MG MG ZS EV` | **Fixed, one left** | MG fixed; "ประกันรถ Mazda **Mazda**2 Hatchback" still doubles (finding 14) |
| 12 | Pills and rounded-xl buttons mixed | **Fixed** | All visible action buttons rounded-xl; pills only on chips and tags |
| 13 | Shop photos: supplier ad and unequal tiles | **Partly** | Both on the same wash tile, `object-contain`. Cloth photo still the supplier ad with "BEST QUALITY 100% PREMIUM" seal and watermark (row 69, waiting on Nithi) |
| 14 | `navy-400` meta text on wash | **Fixed** | Meta text on wash is `navy-500` |
| 15 | Homepage scenario chips ~36 px | **Fixed** | 51 px |
| 16 | Card body text 14 px grey | **Fixed** | 15 px `navy-700` in "ทำไมต้อง" and "สิ่งที่เราสัญญา" |
| 17 | `/claims` amber "ฉบับร่าง อยู่ระหว่างตรวจสอบ" box (ux-copy note) | **Still open** | Unchanged; waits on O8 (row 35) or Nithi's shorter wording |
| 18 | Lab article page: photo, date, related links (row 54) | **Fixed, with a regression** | Built and live, but new dates are in the future (new finding 1) |
| 19 | UNL#64 shop rows 65, 67, 68 | **Fixed** | Gallery `object-contain`; product title; sold-out and empty-shop LINE links |
| 20 | UNL#64 rows 66 (delivery/returns) and 69 (photo seal) | **Still open** | No delivery facts on `/shop` or product pages; seal photo live |

## 3. New findings, most important first

### Must fix

**1. Lab articles show a publish date that hasn't come yet** · code + content
- Where: `/lab/named-driver-someone-else` "เผยแพร่ 13 ธ.ค. 2569" and `/lab/check-seller-licence` "เผยแพร่ 12 ธ.ค. 2569", both seen live on 11 ธ.ค. 2569. Both widths.
- Why it matters: a reader who sees a future date assumes the site is broken or careless. That costs the most trust on the article about spotting fake sellers.
- Fix: the date comes from `published` in `content/lab.ts`, which is set ahead for the one-a-day plan. Either set `published` to the go-live day when a GO ships an article early, or have the page show `min(published, today)`. Better still, only list and render an article once `published ≤ today`, which also keeps the one-a-day rhythm honest. Owner: Core.

**2. 404 pages inside `/lab`, `/insurance` and `/shop` render the whole site twice** · code
- Where: `/lab/xyz-not-here`, `/insurance/byd/nope`, `/shop/nope`. Two headers, two `<main>`, two footers and two skip links stack on screen. `/nope-xyz` at the top level is fine. Both widths.
- Why it matters: old article links, shared product links and typos all land here. A doubled header looks broken, and screen readers get two of every landmark.
- Fix: `app/not-found.tsx` wraps itself in `SiteLayout`, and when `notFound()` fires inside `app/(site)/…`, the `(site)` layout wraps it again. Add `app/(site)/not-found.tsx` without the wrapper, and keep the wrapped one only for top-level misses. While there, give it a second action ("คุยทาง LINE", as the body text promises) and a link to `/lab` on Lab 404s.

**3. Phone menu stays open after tapping "เกี่ยวกับเรา" on the homepage** · code
- Where: `/` at 390 px. Open ☰ and tap เกี่ยวกับเรา: the page scrolls to `#why`, but the menu panel stays open and covers the section heading. The same happens with any same-page `#` link.
- Why it matters: the tap seems to do nothing, so people tap again or leave.
- Fix: `components/layout/Header.tsx` closes the menu only on `pathname` change (`useEffect(() => setOpen(false), [pathname])`). Also close it in each mobile link's `onClick`. This goes away for "เกี่ยวกับเรา" once finding 4 gives it its own page.

**4. Who we are and how we're licensed is still hard to find** · copy + design + code
- Where: header and footer "เกี่ยวกับเรา" → `/#why` (marketing bullets). Broker names and licence numbers appear only as 13 px footer text. `/advisor` never says who you'll talk to. `/lab/check-seller-licence` tells readers to ask the seller for a name and licence number and check them on smart.oic.or.th, but that address is plain text, not a link, and the article never offers our own details. Both widths.
- Why it matters: this is an insurance broker asking strangers to message it on LINE. The site's own article teaches readers to check exactly what the site hides in its footer.
- Fix:
  - Make `/about` a real page: who runs Unlimit Insure, the broker licence lines already published in the footer, and how we are paid (`[รอข้อมูล]` until Nithi confirms; no invented facts). Use no stock people.
  - On `/advisor` and at the end of `check-seller-licence`, add a short block, "ตรวจสอบเราได้: ใบอนุญาตนายหน้าเลขที่ …", linked to `/about`.
  - Make smart.oic.or.th a real link (copywriter confirms the URL).

### Should fix

**5. Lab photos repeat, and some are AI-made** · design + content
- Where: `/lab`, article heroes and the homepage Lab block. 17 cards share 11 images: `article-steering` ×3 (named-driver, renewal-checklist, type1-vs-2plus), `article-who-pays` ×3, `article-types` ×2, `lifestyle-driver` ×2 (including the falling-tree storm article), and `hero-suv` on the พ.ร.บ. article. The three newest cards show steering, who-pays, steering. `docs/progress.md` records `article-repair` and `article-excess` as AI images. The hero and lifestyle photos look like stock or AI, and their source isn't recorded. Both widths.
- Why it matters: the same photo on neighbouring cards reads as a template. A smiling driver on a storm-damage article is off-topic. The house rule is now owner's own photos only, no AI.
- Fix: until real photos exist, give an article without its own photo the system's no-photo tile (brand → navy gradient + one lucide icon per topic, already in `design-system.md`) instead of borrowing another article's photo (`lib/lab-photos.ts`). Record each image's source in `design/photo-briefs.md`, and list for Nithi which slots need his photos: hero, lifestyle, the article images.

**6. Car-model pages are a dead end** · design + code
- Where: `/insurance/byd/byd-dolphin`, and the same template on every model. The only link in `<main>` is "ถามประกันสำหรับ Dolphin". There is no link back to `/insurance`, no link to the related Lab article (`/lab/byd-ev-insurance` exists), no other models of the brand and no closing CTA; after two FAQ items comes the footer. On desktop the hero fills only the left half. Both widths.
- Why it matters: these are the site's most-searched pages (row 70: BYD Dolphin 299 impressions, 0 clicks). A visitor who isn't ready to message has nowhere to go.
- Fix: add a "← ประกันรถตามรุ่น" back link in the hero, then 2 "อ่านต่อ" Lab cards picked by tag (EV, type), "รุ่นอื่นของ BYD" chips and the standard closing panel. Reuse the article page's related-links and closing components. On desktop, put the 3 consideration cards beside the hero or widen the FAQ.

**7. Accident page: emergency numbers can't be tapped** · code + copy
- Where: `/claims`, both widths. The first card says to call "1669" and "191" as plain text. The only `tel:` links on the page call our office.
- Why it matters: the person on this page may be at a crash. On a phone, the first number to tap should be the emergency one, not the broker.
- Fix: make 1669 and 191 `tel:` links styled as two outlined buttons in that card, ≥ 44 px. Wording stays as it is.

**8. Lab cards on the first screen load blank** · code
- Where: `/lab` at both widths. The first row of cards shows empty grey tiles on first paint because every card image is `loading="lazy"`, including the ones above the fold.
- Why it matters: the first impression of the Lab is three empty boxes, and it hurts the largest-paint time.
- Fix: load the first 3 card images eagerly (`priority` / `fetchpriority="high"`); keep the rest lazy.

**9. Homepage Lab block doesn't show new articles** · code
- Where: `/` "บทความและคู่มือ" always shows flood, EV and type1-vs-2plus, while the Lab gets a new article every day.
- Why it matters: returning visitors and anyone arriving from the FB link posts see a homepage that looks unchanged.
- Fix: show the 3 newest published articles (respecting finding 1's date rule), or the newest plus 2 pinned basics.

**10. Article pages ask before they explain** · design
- Where: all Lab articles, both widths. A "ถามเรื่องนี้กับที่ปรึกษา" card with a LINE button sits between the photo and the first paragraph, and the article ends with a second ask ("ดูความต่างนี้กับรถของคุณเอง").
- Why it matters: the reader came to learn, and the first thing under the photo is a sales ask. It also pushes the first paragraph below the fold on phones.
- Fix: move the top card after the first section (or drop it) and keep the closing panel. On phones the contact bar already offers LINE on every screen.

**11. Product page on phones: no order action on the first screen** · design
- Where: `/shop/microfiber-short-350` at 390 px. The photo sits in a large square tile with empty bands above and below the wide image. Title and quantity follow, and "สั่งซื้อทาง LINE" falls below the fold. The phone contact bar is hidden on `/shop/*`, so the first screen has no action.
- Fix: let the gallery tile follow the photo's ratio on phones (or 4:3), and add a sticky bottom bar on product pages with price and "สั่งซื้อทาง LINE", in the same style as `MobileContactBar`.

**12. Phone number breaks in the middle** · design
- Where: `/advisor` phone ("หรือโทร 091-" / "444-5542") and `/claims` desktop contact card ("091-444-" / "5542").
- Fix: `whitespace-nowrap` on phone numbers and the LINE ID wherever they sit in running text.

**13. Small tap targets left** · design
- Where: Lab articles, the ⓘ "อธิบาย … ให้เข้าใจง่าย" buttons are 24 × 24 (4 on renewal-checklist). Phone footer: link rows are 31 px tall; ความเป็นส่วนตัว and ข้อกำหนด are 20 px.
- Fix: give the ⓘ button a 44 px hit area (padding or `::before`) while keeping the icon 16–20 px. Give footer links on phones `py-2.5` (≥ 44 px rows), and space the legal links ≥ 44 px apart.

**14. Lab index is one long list with no way in** · design + code
- Where: `/lab` at 390 px is 10,422 px tall: 17 full-width cards, no topic filter. It grows by one card a day.
- Fix: add tag chips at the top (ก่อนซื้อ · ต่ออายุ · การเคลม · พ.ร.บ. · EV · ความรู้), with the same pill style as the claims switcher. On phones, show cards as compact rows (thumbnail left, as on the homepage Lab block) after the first 3.

### Nice to have

**15. "ประกันรถ Mazda Mazda2 Hatchback"** · code. `/insurance` repeats the brand when the model name already starts with it. Extend the MG fix to a case-insensitive prefix check ("Mazda2" starts with "Mazda").

**16. Brand headings read "B BYD บีวายดี"** · code. On `/insurance` the monogram letter is inside the `<h2>`, so screen readers hear "B BYD". Put `aria-hidden` on the monogram.

**17. Homepage is long on phones (8,186 px)** · design. Still-open item 7: the lifestyle band and "สิ่งที่เราสัญญา" restate "ทำไมต้อง Unlimit". Merging "สิ่งที่เราสัญญา" into "ทำไมต้อง" would remove about 900 px on phones with no loss of content.

## 4. Proposed rows (owner marks `do`)

1. Lab dates: never show a future "เผยแพร่" date; list and render an article only once `published ≤ today` (`content/lab.ts`, Lab pages) · code
2. 404 inside `(site)`: single header and footer (`app/(site)/not-found.tsx`), add a LINE action and a `/lab` link · code
3. Phone menu closes on same-page `#` links (`components/layout/Header.tsx`) · code
4. About page `/about`: who we are, broker licence lines, how we're paid `[รอข้อมูล]`; nav and footer "เกี่ยวกับเรา" → `/about`; "ตรวจสอบเราได้" block on `/advisor` and `check-seller-licence`; smart.oic.or.th as a link · copy + design + code, needs Nithi's facts
5. Lab images: stop reusing other articles' photos and use the no-photo icon tile instead; record each image's source; list the slots that need Nithi's own photos (hero, lifestyle, articles) · design + Nithi
6. Car-model pages: back link, 2 related Lab cards, other models of the brand, closing panel; desktop layout · design + code
7. `/claims`: 1669 and 191 as tap-to-call buttons · code
8. `/lab`: first 3 card images load eagerly · code
9. Homepage Lab block shows the newest articles · code
10. Lab article: move or drop the top "ถามเรื่องนี้กับที่ปรึกษา" card · design
11. Shop product page on phones: photo tile follows the photo's ratio, sticky price + "สั่งซื้อทาง LINE" bar · design
12. No line breaks inside phone numbers and the LINE ID · design
13. Tap targets: ⓘ explain buttons and phone footer and legal links ≥ 44 px · design
14. `/lab` tag chips and compact phone cards · design + code
15. "Mazda Mazda2" brand prefix fix; `aria-hidden` brand monogram · code
16. Homepage: merge "สิ่งที่เราสัญญา" into "ทำไมต้อง Unlimit" (shorter phone page) · design + copy
