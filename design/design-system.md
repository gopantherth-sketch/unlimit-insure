# Design System

Blue/white fintech direction (PROJECT_MASTER.md §6, §37). Visual target: `design/mockups/homepage-selected.webp` (spec: `design/mockup-spec.md`). Tokens live in `tailwind.config.ts`; component classes in `app/globals.css`.

## At a glance (one set, 2026-11-29, UNL#59)

The single reference for colours, fonts, buttons and spacing. Details per area follow below; audit in `docs/design-review/2026-11-29/system-audit.md`.

| Area | Rule |
| --- | --- |
| Colour roles | Action `brand-600` (hover 700, pressed 800) · LINE actions only `line-600` · text `navy-900`, secondary `navy-500` (on `wash` too; `navy-400` only on white) · borders `navy-100` · page `canvas`, sections `wash` · status `success` / `warning` / `danger` |
| Fonts | Prompt for `h1`–`h3`, numbers on display; IBM Plex Sans Thai for everything else; Allura once (hero script) |
| Type steps | Display 38 / 52 / 60 · H1 30 / 40 · H2 26 / 32 · H3 20 · Card title 18 · Body-lg 17 · Body 16 · Body-sm 15 · Meta 13 (Thai minimum) · Micro 12 (Latin only). Use these; no other sizes in new code |
| Buttons | `buttonClass()`: `rounded-xl` by default. Primary (one per view area), secondary (outlined), ghost (text-like), white (on dark). Heights `sm` 36 · `md` 44 · `lg` 48 / 56. LINE uses `LineButton`, always first and widest |
| Pills | Only for chips, tags, filters and status badges, never for actions |
| Eyebrow | Short English, 12 px, uppercase, tracked. Thai eyebrow: same size and colour, no tracking, no uppercase |
| Icons | lucide, outlined, stroke 1.5–2. One icon per idea: never the same icon on sibling cards |
| Spacing | 4 px base. Inside cards 20–24 px (`p-5` / `p-6`); between cards 16–24 px; sections `py-16` phone, `py-20` desktop; container 1200 px with 16 / 24 / 32 px gutters |
| Radius | Inputs and buttons 12 (`rounded-xl`) · inner panels 16 (`rounded-2xl`) · cards 20–24 (`rounded-card`, `rounded-xl2`) · chips full. No `rounded-lg` |
| Elevation | `shadow-card` resting · `shadow-lift` primary button and hover · `shadow-float` header and floating bars |
| CTA density | A page shows the LINE + phone pair at most 3 times (top, middle, end). Other sections use one quiet text link |

## Color

| Token | Hex | Use |
| --- | --- | --- |
| `brand-600` | `#1016D1` | Primary actions, links, accents — sampled from the logo ring |
| `brand-700` / `800` | `#0D12A8` / `#0B0F82` | Hover / pressed |
| `brand-50` / `100` | `#EEF0FF` / `#DDE1FF` | Tinted surfaces, chips, icon tiles |
| `navy-900` | `#0B1330` | Headlines, body text, footer bar |
| `navy-500` | `#4C5A7E` | Secondary text |
| `navy-100` | `#E6EAF3` | Borders, dividers |
| `canvas` | `#F7F8FC` | Page background for app screens |
| `wash` | `#F3F6FD` | Homepage section washes (Why Unlimit, lifestyle band, After you buy), table header rows |
| `line-600` | `#06803B` | LINE buttons and LINE accents (white text AA 5.3:1). `line-700` / `800` hover / pressed; `line-50` / `100` / `200` tinted surfaces and borders. Never put text on the lighter LINE green `#06C755` |
| `success-*` | `#12805C` | Covered / best value; `success-500` `#16A34A` fills the table check circle |
| `warning-*` | `#B45309` | Excess, mock-data labels, renewal due |
| `danger-600` | `#C0263A` | Errors (sparingly); `danger-500` `#DC2626` is the red ✕ in comparison tables only |

Gradients: only soft `brand-50 → wash/white` washes (Smart Compare summary, advisor panel) and photo fades into the page. No stacked gradients, no dark bands except the LINE quote band and the footer bar.

## Typography

Three faces, loaded with `next/font/google` in `app/layout.tsx`:

- **Prompt** 500–800 (`font-display`, `--font-display`) — heavy rounded-geometric Thai display. Applied to every `h1`–`h3` in `globals.css`, the logo wordmark and a few display numbers.
- **IBM Plex Sans Thai** 400–700 (`font-sans`) — body, labels, tables.
- **Allura** (`font-script`, `.script-accent`) — handwritten English accents in brand blue. One on the whole site: "Drive / With Confidence" in the hero (owner decision, D6). Always `aria-hidden`, via `<ScriptAccent>` in `components/brand/Photo.tsx`.

| Role | Size |
| --- | --- |
| Hero H1 | 38 / 52 / 58–62 px (mobile / sm / lg–xl), Prompt bold, 1.18 line-height; line 2 in `brand-600` |
| Why Unlimit H2 | 34 / 42 px |
| Section H2 (`.h-section`) | 26 / 32 px Prompt bold |
| Card title | 18–20 px Prompt semibold/bold |
| Body | 16–17 px, 1.6–1.85 line-height for long Thai text |
| Small / meta | 14 px; 13 px minimum (`text-xs` is 13 px in `tailwind.config.ts`: Thai tone marks need it) |
| Eyebrow (`.eyebrow`) | 12 px, uppercase, 0.18em tracking, brand-600 |

Numbers use `.tabular` (tabular figures).

## Spacing & layout

- Container `.container-page`: max 1200 px, gutters 16 / 24 / 32 px.
- Section rhythm: `py-16` mobile, `py-20` desktop.
- Grid gaps: 12–20 px within cards, 16–24 px between cards.
- Breakpoints: Tailwind defaults — `sm` 640, `md` 768, `lg` 1024, `xl` 1280. Mobile-first.

## Radius & shadow

- Cards `rounded-card` 20 px; inner panels 16 px (`rounded-2xl`); inputs 12 px; buttons and chips fully rounded.
- `shadow-card`: subtle navy shadow for resting cards. `shadow-lift`: blue-tinted for primary buttons, floating panels, hover.

## Components

- **Buttons** (`components/ui/button.ts`): `primary` (solid blue), `secondary` (outlined), `ghost`, `white` (on blue/navy). Sizes `sm` 36 px, `md` 44 px, `lg` 48–56 px. Tap targets ≥ 44 px on mobile. Rounded-xl by default (2026-11-29); pass `rounded-full` only for a chip-like control.
- **Header**: floating white rounded card (`rounded-2xl`, `shadow-float`) inside a sticky bar with 8–12 px inset. Nav: ประกันรถยนต์ · เช็กเบี้ย · บทความ · บริการหลังการขาย · เกี่ยวกับเรา. "เข้าสู่ระบบ" is shown non-interactive with a "เร็ว ๆ นี้" chip until customer accounts exist.
- **Quick quote card**: tab strip on a pale bar; active tab is white with a 4 px blue top bar. Motor + EV live; มอเตอร์ไซค์ / การเดินทาง / สุขภาพ disabled with "เร็ว ๆ นี้". Selects carry a decorative icon tile (`VehicleSelector withIcons`).
- **Feature row / Why cards**: outlined lucide icons at 40–44 px, stroke 1.5, no tiles. Below `sm` both switch to compact rows with the icon on the left (feature icons in a 48 px `wash` tile), which keeps the phone page short. Hero trust points sit in one `wash` panel below 420 px.
- **Headings** wrap with `text-wrap: balance` (globals.css). Where a heading must not break before a repeat mark (ๆ), the component turns balance off and sizes the heading to fit.
- **Comparison marks** (`components/ui/CoverMark.tsx`): filled green check circle / red ✕, with `role="img"` labels.
- **Footer**: white, logo + tagline + LINE button + broker line, 3 link columns + ติดต่อเรา (full width on phones so the email never breaks); links 15 px on phones with 4 px vertical padding for tap targets; navy bottom bar with © line, legal links and the prototype disclaimer (max 48rem wide).
- **LINE chat preview** (`components/brand/LineChatPreview.tsx`): decorative, `aria-hidden`. Stands in for the advisor photo (homepage AdvisorCTA from `sm`, `/advisor` hero on `lg`) until the owner sends one. Shows only our own prefilled message and a typing indicator: never a person, invented replies or customer messages.
- **Lab cards without a photo**: brand-600 → navy-900 gradient tile with a dot pattern, a large faint icon and the icon in a glass square. Replace with a photo when one exists (`photo-briefs.md`). The Lab grid ends with a LINE tile that fills the last slot.
- **Forms**: `.field-label`, `.field-select`, `.field-input` — 48 px height, 16 px text (prevents iOS zoom), visible focus ring `brand-500`.
- **Option cards** (quote wizard): radio/checkbox visually replaced by cards; native input kept (`sr-only`) for keyboard and screen readers. 2 px border, 48 px icon tile (`bg-wash` → solid `brand-600` when checked), Prompt label + hint. Mobile: horizontal row with the indicator at the end; `sm`+: vertical card, indicator top-right, ExplainButton beside it (outside the `<label>`). Icons per usage/priority are mapped in `QuoteWizard.tsx` (`usageIcon`, `priorityIcon`).
- **Inner-page hero** (`components/ui/PageHero.tsx`): `wash → canvas` gradient band, optional back link, eyebrow (short English), Prompt H1 30 / 40 px, body 17–18 px. Used by Lab, Lab article, My Garage, claims, car-model pages and legal pages. Journey pages (results, compare, plan, advisor) use the same wash band inline.
- **Journey steps** (`JourneySteps`): numbered circles joined by lines that fill blue as steps complete; labels from `md`; below `sm` a "label · ขั้นที่ n จาก 5" line (decorative, `aria-hidden`; the list keeps `aria-current="step"`).
- **My Car chip**: `brand-50` rounded-2xl chip with car icon tile, "My Car" micro-label, vehicle + estimated value and a "เปลี่ยนรถ" link (≥ 44 px). Shown on wizard steps 2–3.
- **Sticky action bar**: wizard actions stick to the bottom of the viewport on mobile (white/95 + blur, safe-area padding; back button icon-only with sr-only text) and sit as a normal card footer from `sm`. The results compare bar floats as a rounded-2xl `shadow-float` panel inset 8–16 px from the viewport edge.
- **Plan card** (`InsuranceCard`): rounded-xl2; insurer mark + insurer/product name + type chip; premium in a `wash` panel (Prompt 32 px); four key rows at ≥ 44 px (booleans show the CoverMark next to the text); match badge + list in an outlined panel; source badge; primary "เลือกแพ็กเกจ" + secondary "ดูรายละเอียด" (rounded-xl) and the compare toggle (dashed outline → brand-50 when selected). The recommended card gets a blue ring and a "แนะนำสำหรับคุณ" pill on its top edge.
- **Highlight panels** ("แนะนำสำหรับคุณ", "ต่างกันตรงไหน?", advisor context): rounded-xl2, `brand-100` border, `brand-50 → white` diagonal wash, white inner panels. Closing CTAs on inner pages use a `brand-50 → wash` horizontal wash instead of the old navy card.
- **Contact buttons** (`components/contact/ContactButtons.tsx`, LINE-first launch): `LineButton` solid `line-600` with a green-tinted lift shadow; `CallButton` `outline` / `solid` / `onDark`. Rounded-xl, sizes `sm` and `md` 44 px, `lg` 48–56 px. LINE is always the first and widest action.
- **Mobile contact bar** (`MobileContactBar`): below `sm`, fixed bottom panel with rounded top corners and an upward shadow; LINE and call at 1.4 : 1. Hidden on `/quote*`.
- **Price on request** (`PriceOnRequest`): replaces the premium while `SHOW_PRICES` is off. `line-100` border, `line-50 → white` wash, white icon tile with a tag icon, "สอบถามราคาจริง" in Prompt, full-width LINE button.
- **LINE quote band** (`LineQuoteBand`, homepage): the one dark band besides the footer bar (navy → brand gradient with two blurred glows). Three steps joined by a connector (vertical on phones, horizontal from `sm`); step 1 is filled `line-600`. Buttons are full width below 420 px. QR card (desktop only) with a `line-50` LINE ID chip.
- **Desktop QR** on the advisor page: `lg` only, inside the contact card, `line-50` panel. Phones use the buttons instead.
- **Cards**: `.card` — white, 1 px `navy-100` border, `shadow-card`.
- **Tables**: horizontal scroll inside the card on mobile; sticky first column; `wash` header and group rows; boolean rows use CoverMark (compare table, Lab type matrix, plan detail); differing rows marked with a blue dot; best value in `success-700`.
- **Explain button**: ⓘ icon (or icon + "อธิบายให้เข้าใจง่าย"), opens native `<dialog>`.
- **Source badge**: mock (amber), pending (grey), verified (green).

### Purchase and tracking (Phase 3, behind `PURCHASE_ENABLED`)

Used on `/buy/[productId]` and `/track/[reference]`. Not visible to visitors until online purchase is switched on (C6).

- **Purchase timeline** (`components/track/Timeline.tsx`): five steps from `timelineSteps` (`lib/applications/status.ts`), each with a step label and who acts (customer or staff).
  - Below `sm`, a compact white rounded-2xl card: a row of 6 px segment bars (`success-600` done, `brand-600` current, `navy-100` to do), then one line "ขั้นที่ n จาก 5 · step · actor". The bars are `aria-hidden`.
  - From `sm`, a 5-column `<ol>` of rounded-2xl tiles. Each has a 28 px circle: a check on `success-600` when done, the number on `brand-600` with a `brand-100` ring when current, the number on `navy-100` to do. The current tile gets a `brand-600` border, `brand-50` fill and `shadow-card`, plus `aria-current="step"`. Each state is also given in sr-only text.
  - The buy page shows it at "documents pending"; when the policy is issued, every step shows done.
- **Status card** (track page, `statusTone`): `.card` with a 6 px coloured bar on the left edge, a 44 px rounded-2xl icon tile, the status title and a badge pill. Four tones:
  - `turn` (customer's move: documents, more info, payment): brand bar and tile, solid `brand-600` badge (`tracking.yourTurn`, "ถึงขั้นตอนของคุณ").
  - `waiting` (staff's move): `navy-300` bar, navy tile, `navy-100` badge (`tracking.waiting`).
  - `done` (policy issued): `success-600` bar, success tile, no badge.
  - `stopped` (rejected or cancelled): `danger-600` bar, danger tile, no badge.
  Colour is never the only signal: the title and icon (ClipboardList / Hourglass / ShieldCheck / CircleSlash) carry the meaning.
- **File picker** (`components/track/UploadForm.tsx`): a dashed `navy-200` rounded-2xl panel. It holds the document type select and a file field. The native input is `sr-only` (`peer`) and its label is drawn as a 48 px rounded-xl box with a `brand-50` "Paperclip" pill and the chosen file name, or "ยังไม่ได้เลือกไฟล์" in `navy-500`. Focus ring via `peer-focus-visible`. The upload rules sit below in 13 px `navy-400`. The submit pill is 44 px with a spinner while sending, and the result goes in an `aria-live` line (`success-700` / `danger-600`).
- **Form sections** (`components/buy/BuyForm.tsx`): each part is a `.card` with a section title: a 36 px `brand-50` rounded-xl icon tile, an eyebrow "ส่วนที่ n จาก 3" and an 18 px Prompt title. Yes/no questions use pill radios (`has-[:checked]` → `brand-600` border, `brand-50` fill). The form-level error is a `danger-50` rounded-2xl panel with `role="alert"`. On a commercial-use "yes", a `warning-50` panel links to the advisor and submit is disabled.
- **Consent rows**: the disclosures come first as a bulleted list in a `canvas` rounded-2xl panel. Each consent is a whole-row label: rounded-xl, 1 px `navy-100` border, a 20 px checkbox (`accent-brand-600`) top-left and the text in 14 px `navy-700`. Checked rows turn `brand-300` / `brand-50`. A missing required consent turns the border `danger-500`, with the message below, linked by `aria-describedby`. The optional marketing consent uses the same row and is never pre-checked.
- **Buy-page plan summary**:
  - From `lg`, a sticky right column (340 px, `top-24`) with two cards. The first holds the plan: insurer mark and name, type · car, premium in Prompt 30 px `tabular` with "บาท / ปี", the price note and four key rows (`PlanFacts`). The second holds "documents to prepare".
  - Below `lg`, one compact card above the form: insurer mark, product name (truncated) and premium on the right. A `<details>` row "ดูความคุ้มครองหลักและเอกสารที่ต้องใช้" opens the same key rows and documents.
- **Documents to prepare** (`PrepareDocs`): bold title (`prepareTitle`), a 13 px `navy-500` line (`prepareBody`), then one row per required document with a 16 px `brand-600` FileText icon.

## Icons

lucide-react, outlined. UI icons 16–24 px; homepage feature/section icons 36–44 px at stroke 1.5 in `brand-600` without tiles (mockup). One icon per idea; no decorative icon clusters.

## Imagery

Photo slots are defined once in `components/brand/Photo.tsx` (`photos` map + `<Photo slot="…">`). Files live in `public/images/`:

| Slot | File | Target photo |
| --- | --- | --- |
| hero | `hero-suv.webp` 1400×1000 | Silver compact SUV, front three-quarter, clean road, soft blue sky, blurred modern skyline, empty space left. Shown inside a large elliptical sky arc on the right that bleeds to the page edge and fades out at the bottom |
| lifestyle | `lifestyle-driver.webp` 1200×771 | Smiling young Thai woman at the driver window, daylight. Fades into the `wash` panel on its right |
| advisor | `advisor.webp` 640×800 | Smiling Thai female advisor, headset, navy polo, plain light or transparent background; overlaps the advisor panel's top edge |
| articleFlood / articleEv / articleSteering | `article-*.webp` 480×320 | Flooded street with cars / EV charging plug / hands on a steering wheel |

To replace a slot's image, compress the new file to ≤ 250 KB `.webp` and overwrite the file with the same name. The owner no longer uses Canva (2026-11-16): new graphics come from the owner's own photos, images generated by Gemini, or SVG drawn by Claude. Codex is not used. The old `canva` ids in `photos` are unused history. Images are served pre-sized with `unoptimized` (no image optimiser binding on Workers); only the hero uses `priority`. Never use real insurer logos, car brand badges or readable number plates. Partner tiles stay neutral placeholders until logos are authorised.

## Honesty in layout

The mockup's testimonial carousel is replaced by "สิ่งที่เราสัญญา" (three commitments, icon medallions instead of avatars). No reviews, star ratings, customer counts, satisfaction percentages, or "0%" instalment claims until they are real and approved.

## Accessibility

Skip link, landmark labels, `aria-current` on nav/steps, labelled form controls, error messages linked by `aria-describedby`, `aria-live` for result counts and simulator output, `prefers-reduced-motion` respected.
