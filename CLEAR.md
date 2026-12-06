# Clear

Process: `D:\core-process\AGENTS.md`

Code:  UNL
Usually: —
Local: 20261203-9511a09-1 · http://127.0.0.1:8787
Live:  20261203-9511a09-1 · 2026-12-03

Nithi marks by number: `do: 3, 5 · later: 4 · drop: 2`. Only `do` is work.

Rows came from the old backlog in `docs/agents.md` (adopt 2026-11-18); its ID is first in each Item. Details and briefs: that table and `docs/tasks/`.

| # | Item | Where | Don't touch | Suggest | Status | Candidate |
|---|---|---|---|---|---|---|
| 4 | C3 · Live QA on real phones (iOS Safari, Android Chrome) and live speed; not recorded yet | live | | Emulated 11-19 (Claude): iPhone 13 390, Pixel 7 412, 360 px on 9 public pages: no overflow, no page errors, axe clean (rows 20/22). Repeat loads 25–40 ms to first byte, largest paint ≤ 0.6 s; first visit ~1 s (new connection). Homepage 521 KB (hero 111 KB). Fixed: `.link-arrow` links 44 px tall on phones (were 20), hero eyebrow 13 px (was 11). Still open: Nithi on a real iPhone (Safari) and Android (Chrome) | open | |
| 8 | C4 · Import real products (admin → นำเข้าข้อมูล); retire the mock catalogue, `CATALOG_FROM_CODE=false`, restore `force-dynamic` | app | | Blocked on owner data O4 | open | |
| 9 | C6 · Switch on online purchase (R2 bucket, `r2_buckets`, `PURCHASE_ENABLED=true`, payment account, `e2e:purchase`) | live | | Blocked on C4, C8, O5, O8; also update the privacy line "ไม่มีแบบฟอร์มเก็บข้อมูลส่วนบุคคล" in `content/legal.ts` (W10 review) | open | |
| 10 | C7 · Staff alerts via LINE (`lib/notify` ready; needs Messaging API token + `LINE_ALERT_TO`) | app | | Parked by owner | open | |
| 11 | C9 · Phase 4: renewal reminders and renewal compare | app | | Blocked on real policies | open | |
| 18 | D1 · Advisor portrait 4:5 `public/images/advisor.webp` — a real photo of the owner/advisor, no AI person | app | | Blocked on owner photo O7 | open | |
| 21 | D4 · Insurer logo strip stays hidden (`SHOW_PARTNER_LOGOS=false`) until licensed logos with permission | app | | Blocked on owner logos | open | |
| 29 | W5 · Per-insurer claims guidance once real insurers are known | app | | Blocked on C4 | open | |
| 33 | O7 · Owner: real advisor portrait (own photo) | app | | Unblocks row 18 | open | |
| 34 | O3 · Owner: consent to display from each named broker | live | | Needed for the verify list and C6 | open | |
| 35 | O8 · Owner: legal / licensed review of the verify list | live | | Launch sign-off, C6 | open | |
| 36 | O4 · Owner: real rate tables and quotation files from insurers | app | | Unblocks rows 8, 29 | open | |
| 37 | O5 · Owner: receiving account for premiums (name, PromptPay or bank) | live | | Unblocks row 9 | open | |
| 38 | O12 · Owner: shop details — seller, products, variants, prices, starting stock, own product photos | live | | 11-19: 2 products live in D1 (sponge 50 บาท, cloth 35 บาท, stock 50 each, published, approved W13 text, photos). Still needed: seller name, plain cloth photo (placeholder `microfiber-cloth` deleted 11-19) | open | |
| 39 | O13 · Owner: shop checks — accountant (DBD, VAT, receipts) and licensed reviewer | live | | Unblocks row 12 | open | |
| 54 | Lab article pages: show the article photo, a published/updated date, 2–3 related-article links (e.g. `insurance-types` names `type1-vs-2plus` but does not link it), and Article JSON-LD | app | Insurance copy unchanged | Built 12-06 by Claude: photo under the title, "เผยแพร่" date (first commit date per article), 2–3 "อ่านต่อ" links, Article JSON-LD; test `lib/lab-content.test.ts` | built | |
| 55 | `/lab` order: the starter articles `insurance-types` and `both-type1-who-pays` are last; put the basics first | app | | Built 12-06 by Claude: order in `content/lab.ts` (seasonal New Year article, then insurance-types, type1-vs-2plus, excess, who-pays, repairs, flood, EV) | built | |
| 56 | FB page: no post visible after 28 Sep (logged-out view); week 1 post 1 (due 11-25) not seen | live | | Nithi posts (UNL#50 drafts) | open | |
| 57 | FB page profile vs site: LINE link `lin.ee/9zVay6L` opens LINE basic ID `@119chtup`; confirm on a phone that it is the @unlimit.insure account | live | | Done 11-29 (Claude in Nithi's Chrome): website link https://unlimitinsure.com added under About → Links. Email stays `unlimit.adm@gmail.com` (Nithi 11-29). Intro "ต่อพรบ.แบบออนไลน์ (รับได้ทันที)" is correct (Nithi 11-29). LINE link confirmed as the @unlimit.insure account (Nithi 11-29) · done 11-29 · Claude | done | |
| 58 | FB voice: page posts use "นะคะ" and mascot อารีเกเตอร์; site and UNL#52 drafts use the neutral voice (no ครับ/ค่ะ). Pick one voice for posts | live | | Nithi decides; drafts follow | open | |
| 59 | Production-look design pass on the public pages (Nithi 11-29 via CORE: "looks like a production version, and ready for marketing"): critique, design system, fixes, UX copy, accessibility; before/after screenshots | app | Real people/cars/places stay Nithi's photos (18/33/38); no insurer logos (21); no stack change; no new facts | Critique, system audit, UX copy in `docs/design-review/2026-11-29/`; before/after in `compare/`; built by Claude 11-29, local http://127.0.0.1:8787, not committed | done 11-29 | 20261129-5c7885d-1 |
| 60 | Marketing set in the new site look (Nithi 11-29 "start the marketing set"; creative agent + Canva): refresh the 09-27 set in `design/marketing/` (Facebook cover 1640×624, LINE OA cover 1080×878, LINE rich menu 2500×1686, whose B button still links `/quote`) and the homepage share card `public/og-image.jpg` 1200×630 | live | Nithi's own photos only (18/33/38); no insurer logos (21); no prices, stats or claims promises; free Canva only; FB posts stay with UNL#52 | Approved by Nithi 11-29; files in `design/marketing/` (source in `src/`); `public/og-image.jpg` swapped. Nithi uploads the FB cover, LINE OA cover and rich menu (area B link → `/advisor`) · built by Claude 11-29 | done 11-29 | 20261129-8a7711d-1 |
| 61 | Upload the UNL#60 LINE OA cover and rich menu (area B link → `/advisor`) in LINE OA Manager | live | | Waiting: Nithi has asked for access to the UNL LINE OA (11-29). Files and action table in `design/marketing/` | open | |
| 62 | New Lab article "ก่อนเดินทางปีใหม่ เช็กวันหมด พ.ร.บ. และประกันรถ" (idea from CONTENT-UNL, Nithi "Yes, send it" 11-30; source: Grok research 2026-11-30 item 2, คปภ. news 25 Nov 2569): why the end dates matter in general terms (พ.ร.บ. covers injury, not repairs, same wording as `insurance-types`), where to find the dates, what to keep in the car, a general pre-trip car checklist, at a scene → link `both-type1-who-pays`; related `insurance-types`, `both-type1-who-pays`, `flood-cover`; live by mid-December, then CONTENT-UNL makes the post image and MKT the post | app | `docs/content-style-guide.md` (no ครับ/ค่ะ, "โดยทั่วไป", no urgency, prices, stats or insurer names); no คปภ. statistics; พ.ร.บ. renewal timing or penalties go to verify (O8) | Draft built by Claude 12-03 (Nithi "Do it" to CORE priority list, item 4): slug `new-year-trip-check`, first on /lab, photo = homepage lifestyle photo for now; checks pass, copywriter review applied; local http://127.0.0.1:8787/lab/new-year-trip-check. Wording and photo approved "Approve as is" (Nithi via CORE 12-03) | done 12-03 | 20261203-9511a09-1 |
| 63 | Shop: add more products (Nithi 12-06 "Add more shop products"): names, variants, prices, starting stock, own photos | live | Real prices only on `/shop`; no gifts or discounts tied to insurance; own photos only | Waiting: Nithi sends the product list and photos; Claude enters them in admin → ร้านค้า → สินค้า (or Nithi does) | do | |
| 64 | Shop pages review (Nithi 12-06 "Improve the shop pages"): `/shop` and product pages on phone and desktop, wording, LINE order message, empty/sold-out states; findings become rows for Nithi to mark do | app | `content/shop.ts` copy rules; `PURCHASE_ENABLED`/`SHOW_PRICES` stay insurance-only | Review done 12-06 (designer agent, live 390/1440 px): findings → rows 65–69 · done 12-06 · Claude | done | |
| 65 | Shop product page: main gallery photo uses `object-cover` in a square, cropping the microfiber photo (text and logo cut); use `object-contain` with padding like the cards (`components/shop/ProductGallery.tsx`) | app | | From UNL#64 | open | |
| 66 | Shop: no delivery or returns facts (courier, fee, free-shipping threshold, dispatch time, returns/exchange); add a short block on `/shop` and product pages (`content/shop.ts`) | app | No invented facts: `[รอข้อมูล]` until Nithi answers | From UNL#64 · needs Nithi's answers | open | |
| 67 | Shop product SEO: title is only the product name, description ~30 chars, `og:image` is the site default not the product photo, Product JSON-LD offers lack `availability`; also the JSON-LD `<` escape is a no-op (`"<"` should be `"\u003c"`) in `app/(site)/shop/[slug]/page.tsx` | app | | From UNL#64 | open | |
| 68 | Shop dead ends: sold-out box has no next step, empty shop line has no LINE link, and on `/shop` the phone bar's แอด LINE opens the insurance greeting (`components/layout/MobileContactBar.tsx`, `content/shop.ts`) | app | | From UNL#64 | open | |
| 69 | Shop product content (admin, D1): sponge's only option "1 ชิ้น" makes the LINE message read "แบบ: 1 ชิ้น / จำนวน: 3"; microfiber text says "กดสั่งซื้อทาง LINE เพื่อระบุจำนวน" though the page has a quantity picker; microfiber photo carries a "BEST QUALITY 100% PREMIUM" seal (unprovable claim) | live | Own photos only | From UNL#64 · Nithi: clean photo, packs or single sponge? | open | |
Where: `mock` · `app` · `live`
Status: `open` · `do` · `built` · `help` · `done` · `later` · `drop`. Date and builder: `done 11-17 · Claude`. Fit is advisory: `fit: Cursor`.
Numbers are never reused. One line per row. At the start of a batch, `done` rows move to `DONE.md`.
