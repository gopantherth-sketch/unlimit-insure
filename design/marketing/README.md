# Marketing images (2026-11-29, UNL#60; replaces the 2026-09-27 set)

Refresh of the 2026-09-27 set to match the site's production look (UNL#59): white page, photo on the right with the curved edge, Prompt headings with the second line in `brand-600`, IBM Plex Sans Thai body, "Drive With Confidence" in Allura once per image, LINE button `line-600` with 12 px corners, lucide outline icons on `brand-50` tiles.

**Status: approved by Nithi 2026-11-29.** `og-image-1200x630.jpg` is also `public/og-image.jpg` (the site's link-share card). Nithi uploads the covers and the rich menu.

Photos: only `public/images/hero-suv.webp` (site hero). Logo: `public/brand/unlimit-mark.png` + "Unlimit Insure" set in Prompt, as in the site header. No insurer names or logos, prices, statistics, reviews or claim promises.

| File | Where it goes |
|---|---|
| `facebook-cover-1640x624.jpg` | Facebook page → Edit cover photo. Text sits at x 300–890, inside the phone crop (about x 265–1375) and clear of the profile photo at the bottom-left. On phones the back of the car is cropped. |
| `line-oa-cover-1080x878.jpg` | LINE Official Account Manager → Home / Profile → Cover image. Text is in the top half; LINE puts the profile photo and name over the lower part (the car). |
| `line-richmenu-2500x1686.png` | LINE OA Manager → Chat screen → Rich menu → Create → template "Large, 6 areas (3 × 2)" → upload. |
| `og-image-1200x630.jpg` | Homepage link-share card. Core replaces `public/og-image.jpg` with it. |

## Rich menu actions (set in LINE OA Manager, left to right, top to bottom)

| Area | Label on image | Action |
|---|---|---|
| A (green) | ขอราคาประกัน / ส่งรุ่นรถมาในแชต | Text: `ขอราคาประกัน` (auto-reply asks for brand, model, year) |
| B | ให้ที่ปรึกษาช่วยดู / เลือกรถ เช็กแผนบนเว็บ | Link: `https://unlimitinsure.com/advisor` (changed: `/quote` now redirects) |
| C | เมื่อเกิดเหตุ / ขั้นตอนเบื้องต้น | Link: `https://unlimitinsure.com/claims` |
| D | ต่อประกัน / เทียบก่อนต่ออายุ | Text: `ต่อประกัน` (auto-reply asks for the current policy's expiry date and car) |
| E | โทรหาเรา / 091-444-5542 | Link: `tel:+66914445542` |
| F | ความรู้ประกันรถ / บทความและคู่มือ | Link: `https://unlimitinsure.com/lab` |

Claims wording: area C links to the general guide only. No promise to handle or speed up claims until the service scope is confirmed (`docs/verify-before-launch.md`).

## Re-render

Edit the HTML in `src/` (shared tokens in `src/brand.css`), then run `bash src/render.sh` (or `bash src/render.sh og-image` for one). Needs Chrome, Python with Pillow and an internet connection for Google Fonts.
