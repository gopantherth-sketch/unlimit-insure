# Full audit · unlimitinsure.com · 2026-12-26

Report only. No site code or copy was changed, nothing was pushed or deployed.

**About the dimensions.** The request said "all 8 dimensions", but the pasted text was cut off partway through dimension 5. Dimensions 1 to 5 follow the original wording. **Dimensions 6 (compliance), 7 (technical SEO) and 8 (analytics) are our reading of the role line, not the original wording.**

**How it was tested.** Live site, candidate `20261220-07b1fb1-1`, on 26 Dec 2026 (Bangkok):

- Chromium at 390 × 844 with an iPhone 13 profile, and at 1440 × 900: 12 pages at each size, plus 13 form and handoff scenarios.
- A crawl of all 50 sitemap URLs.
- A read of the form, LINE, analytics and SEO code.
- `line.me` and `/api/events` were blocked during site tests, so nothing reached the analytics counters. LINE's own link pages were opened separately with the word "test" or a made-up car. No message was sent to the LINE account.

**Marks.** *Confirmed* = seen on the live site or in the code. *Assumption* = our judgement, not measured. Known findings from `CLEAR.md` and the 12-11 review are listed in section 4, not repeated as new.

## 1. Summary

The basics are sound. No page tested scrolls sideways, no page logged a JavaScript error, the automated accessibility check (axe, WCAG A/AA) found nothing, and layout shift is 0. The insurance explanations are balanced. On phones the prefilled LINE message is built correctly.

The weak point is the last step, from website to LINE:

1. **On a Windows computer the main LINE button is a dead end.** It opens LINE's English marketing homepage.
2. **On `/advisor`, three of the visible ways into LINE drop the car the customer just entered**, including the green bar fixed to the bottom of the phone screen.
3. **Many common cars cannot be entered**, for example an Isuzu D-Max older than 2019. The way out carries nothing forward.
4. **The current analytics cannot show where people drop out**, so none of this would appear in the numbers.

| # | Dimension | Verdict |
|---|---|---|
| 1 | Visual design and credibility | Good and consistent. Licence shown only in the footer |
| 2 | Navigation, mobile, LINE browser | Good base. Form starts low on phones; competing LINE button |
| 3 | Vehicle intake form | Works for cars in the list. Weak on older cars, missing brands, back and refresh |
| 4 | LINE handoff | Phones: link and encoding correct. Windows desktop: broken |
| 5 | Product clarity and conversion | Clear and fair. No reply time; model pages promise plans they do not show |
| 6 | Compliance *(our reading)* | Licence and commission disclosed. Legal pages still say "draft" |
| 7 | Technical SEO *(our reading)* | Clean basics. Weak internal links to model pages |
| 8 | Analytics *(our reading)* | Privacy-friendly, but the funnel is mostly dead |

## 2. Findings, most severe first

### Critical

**A1. Desktop: "ส่งข้อมูลทาง LINE" leads to LINE's marketing homepage** · Confirmed · dimension 4 · row 92
- Evidence: with a Windows Chrome identity, `https://line.me/R/oaMessage/…` redirects to `https://www.line.me/en/` (`shots/line-desktop.jpg`). The add-friend link `line.me/R/ti/p/…` works on desktop and shows a QR code. Source: `lib/contact.ts:9`, used by `components/contact/ContactButtons.tsx:38`.
- Reach: every LINE button with a prefilled message. That is the main button on `/advisor`, three buttons on the homepage, the footer button on every page checked, and **"สั่งซื้อทาง LINE" in the shop** (`components/shop/OrderPicker.tsx:99`).
- LINE's documentation says these URL schemes are supported on LINE for iOS and Android ([LINE Developers](https://developers.line.biz/en/docs/messaging-api/using-line-url-scheme/)).
- Not known: a Mac identity was not redirected, but whether a chat opens there was not tested. A Windows PC with the LINE app installed was not tested either.
- Fix: on desktop, open a small panel instead of the link. Show a QR code that carries the car to the phone, a "คัดลอกข้อความ" button and the LINE ID. There is no copy button today.

**A2. `/advisor`: three LINE entry points lose the customer's car** · Confirmed · dimensions 2 and 4 · row 93
- Evidence: after choosing Isuzu D-Max 2021, only "ส่งข้อมูลทาง LINE" carries the car. These do not:
  - the phone's fixed "แอด LINE" bar, same green, always on screen (`components/layout/MobileContactBar.tsx:28`, `shots/m-advisor-car.jpg`);
  - the header "แอด LINE" button (`components/layout/Header.tsx:69`);
  - the desktop QR code (`components/insurance/AdvisorContact.tsx:98`, `shots/d-advisor-car.jpg`).
- The footer button on the same page opens a general greeting, also without the car.
- Why it matters: the customer believes the details were sent, and the advisor has to ask again. The QR code and header button matter most, because they are the LINE routes that still work on Windows.
- Fix: on `/advisor`, give the bar and header the same prefilled message, or hide them there. Point the QR code at the `/advisor?brand=…` address so the phone opens the same car. That address is shorter than the full message, so the code stays easy to scan.

### High

**A3. Many real cars cannot be entered** · Confirmed for the list; share of customers is an assumption · dimension 3 · row 94
- Evidence (`lib/data/vehicles.ts`, seen in the live dropdown):
  - Popular models start late: D-Max 2019, City 2019, Navara 2020, Ranger 2022, Everest 2022, Civic 2022, Triton 2023. No car before 2015 can be chosen.
  - 16 brands only. Not listed: BMW, Mercedes-Benz, Volvo, Lexus, and EV brands such as NETA, AION, Deepal, Zeekr and XPENG.
  - Every current model ends at 2026, so **a 2027 car cannot be chosen from next week**.
- The escape link "ไม่เจอรุ่นรถของคุณ?" goes to plain `/advisor` and carries nothing. The LINE message then has "รถ:", "ปีรถ:" and "รุ่นย่อย/เครื่องยนต์:" all blank.
- Nothing helps when the model is listed but the year is not.
- Fix: add "ไม่พบรุ่น/ปี พิมพ์เอง" to the model and year lists, with one free-text box carried into LINE. This covers every gap without a perfect list. Then extend the years, starting with pickups.

**A4. Model pages promise plans that are not there, and do not ask the year** · Confirmed · dimensions 3 and 5 · row 96
- Evidence: 15 of the 19 model pages say "ลองดูแผนสำหรับ … ของคุณ เราเลือกรุ่นไว้ให้แล้ว" (for example `content/models.ts:384`). No plans are shown, because public products are switched off. Some FAQ answers also say "ตอนเปรียบเทียบ ลองดูรายละเอียด…" with nothing to compare (`content/models.ts:408`).
- The LINE message from these pages has a blank "ปีรถ:". Leaving out the default year is correct, but nothing asks for the real one.
- Fix: replace the sentence with what really happens (choose the year, then ask on LINE). Add a year choice and the optional sub-model beside the button. See also row 77.

**A5. No reply time or advisor hours anywhere** · Confirmed · dimension 5 · row 98
- Evidence: a search of the page text and components found no working hours and no reply time. `/advisor` explains that the message is editable, but only in 12 px grey text under the buttons, and it does not say what happens after sending.
- "ฟรี ไม่ผูกมัด", "ไม่บังคับซื้อ" and "ยังไม่ต้องให้เบอร์" are already there and work well.
- Fix: one line next to the button: who replies, during which hours (`[รอข้อมูล]`), and that we do not contact anyone who has not messaged first. The owner must confirm that last promise; it is already on the verify list (`content/home.ts:92`).

**A6. The analytics cannot show the funnel** · Confirmed · dimension 8 · row 99
- Evidence: the admin funnel has six steps (`lib/analytics/events.ts:47`). The first four fire only on `/quote`, `/quote/results` and `/compare`, which now redirect to `/advisor`. Only `advisor_viewed` and `contact_line` can still count.
- A completed home form sends no event of its own. In the test only `advisor_viewed` was sent.
- `model_page_viewed` does not record which model, and `advisor_viewed` does not record where the visitor came from.
- LINE taps on model pages and articles are mostly recorded as `mobile_bar`, `header` or `footer`, not by page.
- No referrer or campaign tag is stored, so Google, Facebook and direct visits look the same.
- Fix, still anonymous and without cookies: add `quote_form_submitted` and `quote_form_error`; record the model on model pages; record the source on `advisor_viewed`; add a short allow-list for traffic source; rebuild the funnel as home or model page → advisor → LINE tap.

**A7. Terms and privacy pages tell visitors they are drafts** · Confirmed · dimension 6 · row 100
- Evidence: both show "ฉบับร่าง อยู่ระหว่างการตรวจสอบทางกฎหมาย" (`components/legal/LegalDocument.tsx:14`, live on `/terms`). Row 88 covers the same problem on `/claims` only.
- Timing: the regulator's revised selling rules start on **1 January 2027**, per the OIC release recorded in `docs/marketing/research/2026-12-09.md`. The points listed there include using only one's own licence, and accurate, clear advertising. The site shows two brokers, but nothing tells a customer which of them is replying.
- Not known: we have not read the full rules, so we cannot say the site breaks any of them. This needs the licensed review in row 35.
- Fix: finish that review first, then remove the draft lines. Do not only delete the wording. Ask the reviewer whether each LINE reply should name the licensed person.

### Medium

**A8. The form forgets what was entered** · Confirmed · dimension 3 · row 95
- Evidence: all four fields are empty after pressing Back from `/advisor`, after a refresh, and after switching between the car and EV tabs. A sub-model typed first is wiped when the brand is chosen (`components/insurance/VehicleSelector.tsx:102`). `/advisor` has no "แก้ไขรถ" link, so fixing a wrong year means starting again.
- Fix: keep the draft in session storage, keep the sub-model when the brand changes, and add an edit link on `/advisor`.

**A9. After submitting on a phone, the `/advisor` heading is hidden** · Confirmed at 390 px in emulation · dimension 2 · row 95
- Evidence: the page opens scrolled by 74 px, so the title sits behind the fixed header (heading ends at 72 px, header at 74 px; `shots/m-advisor-car.jpg`). Opening `/advisor` directly is fine, and so is desktop.
- Fix: scroll to the top after navigation, or set a scroll margin equal to the header height.

**A10. The error message is general** · Confirmed · dimension 3 · row 95
- Evidence: an empty form shows one line under the button, "กรุณาเลือกยี่ห้อ รุ่น และปีรถให้ครบ" (`shots/m-form-error.jpg`). No field is marked, `aria-invalid` is not set, and focus stays on the button.
- Fix: mark the first missing field and move focus to it.

**A11. On phones the form starts below the first screen** · Confirmed position; effect is an assumption · dimensions 1 and 2 · row 97
- Evidence: the fields start 761 px down and the submit button ends at 1,201 px on an 844 px screen (`shots/m-home.jpg`). The photo and three trust points come first. The action visible at once is "แอด LINE", which carries no car details.
- Fix: make the photo shorter on phones and place the three trust points after the form.

**A12. The LINE message misses details advisors usually need** · Confirmed content; need is an assumption until an advisor confirms · dimension 4 · row 101
- The good part: a fixed first line, one detail per line, and brackets to fill in. It is easy to scan.
- Missing: private or commercial use (the D-Max page itself says this can affect a claim), province, and named driver. The type line offers only "ชั้น 1 / 2+ / 3+", with no ชั้น 3, พ.ร.บ. or "ยังไม่แน่ใจ" (`content/contact.ts:83`).
- The message says "ซ่อมห้าง" while most of the site says "ซ่อมศูนย์".
- Fix: add these as fill-in lines in the message, not as new form fields. Leave out blank lines for details the customer did not give.

**A13. Years are shown only in the Western calendar** · Confirmed; effect is an assumption · dimension 3 · row 95
- Fix: show "2024 (2567)". Many Thai owners know their car's year in the Buddhist calendar.

**A14. Model pages have almost no internal links** · Confirmed · dimension 7 · row 102
- Evidence: among the 50 sitemap pages, each of the 19 model pages is linked from exactly one, `/insurance`. The BYD article says pages exist only for Dolphin and Atto 3 (`content/lab.ts:1292`), but five BYD pages are live, and it links to none of them. Rows 70 and 77 cover part of this.
- There is no EV page under `/insurance`. The EV and "Type 1 vs 2+" hubs are articles in the Lab.
- Fix: correct the BYD article and link both ways. Do this with rows 70 and 77.

### Low

**A15. Smaller SEO gaps** · Confirmed · dimension 7 · row 102
- The sitemap has no `lastmod` dates and leaves out the two shop product pages (`app/sitemap.ts:15`).
- Article data has a published date but no modified date (`lib/structured-data.ts:33`).
- Most model and article titles pass 60 characters once " | Unlimit Insure" is added, so Google may cut them. The brand name is the part at the end.

**A16. Example premiums have no note** · Confirmed · dimension 5 · row 103
- Evidence: `/lab/type1-vs-2plus` uses 15,000 and 9,000 บาท without the style guide's line "ตัวเลขในตัวอย่างนี้ใช้เพื่ออธิบายเท่านั้น" (`content/lab.ts:965`).
- It also says the whole 6,000 บาท difference pays for collisions with no other party. Other parts of a plan, such as the sum insured, can also differ.
- Fix: add the note and soften the sentence, through the copy desk.

**A17. The sub-model text goes into the page address** · Confirmed · dimension 6 · row 103
- Evidence: whatever is typed appears in `/advisor?…&trim=…`. The privacy page does say that car details are in the URL. `/advisor` says "หน้านี้ไม่เก็บข้อมูลส่วนตัวของคุณ", which holds only if nobody types a name or plate there.
- Fix: add "ไม่ต้องใส่ทะเบียนหรือชื่อ" to the hint.

**A18. Car/EV tabs ignore the arrow keys** · Confirmed · dimension 2 · row 103
- Tab and Enter still work. Fix: add arrow-key support, or use plain buttons.

## 3. What works, keep it

- **Encoding:** Thai text, `&`, `/`, `%`, `#`, `+`, quotes and an emoji all arrive in the prefilled message. Line breaks and symbols also survive LINE's own iPhone and Android link pages. The longest test link was 1,679 characters.
- **Blank sub-model:** no stray dot or punctuation. The "·" joiner appears only on screen and only when there is a sub-model.
- **Double tap on submit:** adds one page to the history, not two.
- **Phone keyboard:** the form fields are 16 px, so iPhone should not zoom in. The sub-model field shows a "done" key.
- **Thai text:** no clipped vowels or tone marks were found by script or in the screenshots viewed.
- **Speed:** main content appeared within 0.5 to 2.5 seconds on this PC's connection. This is a lab figure, not real users.
- **Insurance content:** Type 1, 2+, 3+, 3 and พ.ร.บ. are explained fairly, with "โดยทั่วไป" and policy conditions. EV text covers battery wear, home charger, towing and where to repair. The facts still need the licensed review (161 items in `docs/verify-before-launch.md`).
- **Disclosure:** licence numbers are in the footer, and commission is explained in the terms.
- **SEO basics:** all 50 URLs return 200 with one H1, a unique title and a canonical address. No broken internal links. `/advisor` addresses with car details are `noindex`.

**Taps to LINE:** from a model page, 2 taps and then Send. From the homepage, choose 3 lists, then 2 taps and Send.

**Comparison tables:** none are live. The Type 1 vs 2+ comparison is a text list, because plan data is switched off, so table design could not be judged.

## 4. Known findings still open

| Topic | Existing row |
|---|---|
| No About page; licence only in the footer (7,237 px down on a phone) | 75, 88(c) |
| Model pages are a dead end | 77, 70 |
| `/claims` says "draft"; `/insurance` has no "model not listed" line | 88(a), 88(b) |
| Repeated and AI-made Lab photos | 76 |
| Phone number breaks across lines on `/advisor` | 83 |
| Small tap targets: ⓘ 24 px, footer links 31 px, legal links 20 px | 84 |
| `/lab` is one long list (now 13,471 px on a phone) | 85 |
| Long homepage on phones (8,193 px) | 87 |
| Stolen-car wording in the glossary | 90 |
| Licensed review of claims and legal text | 35 |
| Real-phone check | 4 |

## 5. Data blind spots

- **Search Console, current data:** not opened. The latest figures in the repo are from 5 December (row 70).
- **Admin analytics counts:** not opened, because it needs a sign-in. No GA4 code was found on the site.
- **Leads and sales:** how many LINE chats arrive, how complete they are, and how many become policies.
- **Advisor side:** hours, reply time, who answers, saved replies, and the LINE greeting message.
- **LINE handoff specification:** none was supplied. The code was treated as the specification.
- **Real devices:** iPhone Safari, Android Chrome and the LINE in-app browser. Keyboard jumps and the final opening of the LINE app were not seen.
- **Desktop with the LINE app installed**, and whether a chat opens on a Mac.
- **Regulator's full text** for the rules starting 1 January 2027.
- **Real-user speed** (Core Web Vitals).

## 6. Suggested order

1. **Fix the handoff:** rows 92 and 93 together. Small change, affects every desktop lead and the shop.
2. **Before 1 January:** row 100, the licensed review, and the 2027 year in row 94.
3. **Measure:** row 99, so later changes can be judged.
4. **Let every car in:** rows 94, 95 and 96.
5. **Then:** rows 98 and 101, once Nithi gives hours and an advisor confirms the details needed. After that, 97, 102 and 103.
