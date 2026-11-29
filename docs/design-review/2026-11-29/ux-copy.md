# UX copy pass · buttons, headings, empty states · 2026-11-29 (UNL#59)

Voice: `docs/content-style-guide.md` (คุณ / เรา, no ครับ/ค่ะ, non-pushy). Insurance statements unchanged (O8 verify list). Only labels and one empty state changed.

## Changed

| Where | Before | After | Why |
|---|---|---|---|
| Header, phone bar, short LINE buttons (`contact.labels.line`) | แอดไลน์ | แอด LINE | Same word for the same thing: every other button and line writes "LINE" in Latin letters (คุยกับเราทาง LINE, ส่งข้อมูลทาง LINE, @unlimit.insure) |
| LINE band step 1, QR caption | แอดไลน์ / สแกนเพื่อแอดไลน์ | แอด LINE / สแกนเพื่อแอด LINE | Same |
| `/shop` empty state | ยังไม่มีสินค้าในร้าน [รอข้อมูล] | ยังไม่มีสินค้าในร้านตอนนี้ | `[รอข้อมูล]` marks a missing fact for staff; customers would see it as a broken page. The empty state now says what is true |
| Hero eyebrow | DRIVE A BETTER TOMORROW | (removed) | Second English tagline next to the script "Drive With Confidence" (owner's D6 choice stays) |
| Section labels | ADVISOR · CAR MODELS · CLAIM HELP · LEGAL · REAL-LIFE COVERAGE · REAL QUOTE ON LINE · ร้านค้า UNLIMIT; "Insurance Lab" above an article that already has the "Insurance Lab" back link | (removed) | Each only repeated the Thai heading under it in English. Kept where they add information: the car brand on model pages and "Insurance Lab" on `/lab` |

## Checked, no change

- **Primary actions** start with a verb and say what happens: ให้ที่ปรึกษาช่วยดู · คุยกับเราทาง LINE · ส่งข้อมูลทาง LINE · ถามเรื่องนี้ทาง LINE · สั่งซื้อทาง LINE · ถามประกันสำหรับ {รุ่น}.
- **Lifestyle link** คุยเรื่องรถของคุณ goes to `/advisor`, which is where you talk about your car. OK as a quiet link.
- **Headings** are questions or plain statements in the reader's words (เกิดเหตุแบบนี้ ต้องดูอะไรในประกันรถ?, ทำไมต้อง Unlimit Insure). OK.

## For Nithi (not changed: needs a decision)

- `/claims` shows "ฉบับร่าง อยู่ระหว่างตรวจสอบ …" in an amber box at the top. It is the strongest "not finished" signal on the site. It goes away with the licensed review (O8, row 35), or Nithi can approve shorter wording such as "ขั้นตอนจริงเป็นไปตามเงื่อนไขกรมธรรม์และบริษัทประกันของคุณ".
