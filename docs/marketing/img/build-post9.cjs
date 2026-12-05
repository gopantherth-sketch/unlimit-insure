// UNL FB Post 9 (byd-ev-insurance, Wed 23 Dec) image · CONTENT-UNL chat · 2026-12-05 · approved by Nithi 12-05.
// Base: post9-base.jpg (AI background, Nithi via Gemini; unbranded EV charging at home). Adds headline, short answer, 4-point card, footer, logo.
// Text only from WEEKS-2-5-FB-2026-12.md "Post 9" (same as the live Lab article). Run: node build-post9.cjs
const p = require("D:/Digital Namecard/template/node_modules/puppeteer");
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const b64 = f => fs.readFileSync(path.join(dir, f)).toString("base64");
const bg = "data:image/jpeg;base64," + b64("post9-base.jpg");
const logo = "data:image/png;base64," + fs.readFileSync(path.join(dir, "../../../public/brand/unlimit-logo-full.png")).toString("base64");

const rows = [
  ["", "แบตเตอรี่และวิธีคิดค่าเสื่อม"],
  ["", "เครื่องชาร์จที่บ้านและสายชาร์จ (มีเฉพาะบางแผน)"],
  ["", "ซ่อมศูนย์หรือซ่อมอู่ และที่รับซ่อมรถไฟฟ้าใกล้คุณ"],
  ["", "ชั้น 1 หรือ 2+ ถ้าชนเองโดยไม่มีคู่กรณี<br>จะรับค่าซ่อมเองได้แค่ไหน"],
];

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1080px;position:relative;overflow:hidden;font-family:'IBM Plex Sans Thai',sans-serif;
 background:url(${bg}) center/cover no-repeat}
.logo{position:absolute;right:56px;top:52px;height:104px}
h1{position:absolute;left:86px;top:86px;font-size:60px;line-height:1.28;font-weight:700;color:#14143a;letter-spacing:-.5px}
.ans{position:absolute;left:89px;top:260px;font-size:30px;font-weight:700;color:#1A1AD6}
.card{position:absolute;left:89px;top:318px;padding:18px 28px 16px;border-radius:22px;
 background:rgba(255,255,255,.72);box-shadow:0 8px 28px rgba(26,26,214,.08)}
.card li{list-style:none;font-size:23px;line-height:1.55;color:#2b2f4a;padding:4px 0 4px 22px;position:relative}
.card li:before{content:"";position:absolute;left:0;top:16px;width:10px;height:10px;border-radius:50%;background:#1A1AD6}
.card b{color:#1A1AD6;font-weight:700}
.foot{position:absolute;left:89px;bottom:46px;font-size:21px;color:#5a5f78}
</style></head><body>
<img class="logo" src="${logo}">
<h1>ขับ BYD<br>ประกันรถไฟฟ้าควรดูอะไรบ้าง</h1>
<div class="ans">จุดที่ควรดูคล้ายรถ EV ทุกคัน</div>
<div class="card"><ul>${rows.map(([k, v]) => `<li>${k ? `<b>${k}:</b> ` : ""}${v}</li>`).join("")}</ul></div>
<div class="foot">เป็นไปตามเงื่อนไขและข้อยกเว้นของกรมธรรม์</div>
</body></html>`;

(async () => {
  const br = await p.launch();
  const pg = await br.newPage();
  await pg.setViewport({ width: 1080, height: 1080 });
  await pg.setContent(html, { waitUntil: "networkidle0" });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(dir, "post9-1080-preview.png") });
  await br.close();
  console.log("saved post9-1080-preview.png");
})();
