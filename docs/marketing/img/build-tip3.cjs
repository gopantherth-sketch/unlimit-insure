// UNL FB Monday tip card 3 (Mon 14 Dec, re-cut of dealer-vs-garage) · CONTENT-UNL chat · 2026-12-01 · approved by Nithi 12-01 (Nithi posts).
// Base: tip3-base.jpg (AI background, Nithi via Gemini). Adds Thai headline, the 4 decision points, footer, logo.
// Text only from WEEKS-2-5-FB-2026-12.md "Post 5" (same as the live Lab article). Run: node build-tip3.cjs
const p = require("D:/Digital Namecard/template/node_modules/puppeteer");
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const b64 = f => fs.readFileSync(path.join(dir, f)).toString("base64");
const bg = "data:image/jpeg;base64," + b64("tip3-base.jpg");
const logo = "data:image/png;base64," + fs.readFileSync(path.join(dir, "../../../public/brand/unlimit-logo-full.png")).toString("base64");

const rows = [
  ["เบี้ย", "ซ่อมศูนย์มักสูงกว่าซ่อมอู่"],
  ["อายุรถ", "หลายบริษัทรับซ่อมศูนย์เฉพาะรถที่อายุไม่เกินที่กำหนด"],
  ["ความสะดวก", "ศูนย์หรืออู่ในเครืออยู่ใกล้บ้านหรือที่ทำงานไหม"],
  ["ระยะเวลาซ่อม", "ขึ้นกับคิวงานและอะไหล่ของแต่ละที่"],
];

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1080px;position:relative;overflow:hidden;font-family:'IBM Plex Sans Thai',sans-serif;
 background:url(${bg}) center/cover no-repeat}
.logo{position:absolute;right:56px;top:52px;height:104px}
.kick{position:absolute;left:89px;top:72px;font-size:24px;font-weight:700;color:#fff;background:#1A1AD6;border-radius:999px;padding:4px 18px}
h1{position:absolute;left:86px;top:122px;font-size:66px;line-height:1.28;font-weight:700;color:#14143a;letter-spacing:-.5px}
.card{position:absolute;left:89px;top:326px;padding:20px 30px 18px;border-radius:22px;
 background:rgba(255,255,255,.72);box-shadow:0 8px 28px rgba(26,26,214,.08)}
.card li{list-style:none;font-size:24px;line-height:1.5;color:#2b2f4a;padding:6px 0 6px 46px;position:relative}
.card li .n{position:absolute;left:0;top:9px;width:30px;height:30px;border-radius:50%;background:#1A1AD6;color:#fff;font-size:18px;font-weight:700;text-align:center;line-height:30px}
.card b{color:#1A1AD6;font-weight:700}
.foot{position:absolute;left:89px;bottom:46px;font-size:21px;color:#5a5f78}
</style></head><body>
<img class="logo" src="${logo}">
<div class="kick">ทิปสั้น</div>
<h1>ซ่อมศูนย์หรืออู่<br>ดูจาก 4 เรื่องนี้</h1>
<div class="card"><ul>${rows.map(([k, v], i) => `<li><span class="n">${i + 1}</span><b>${k}:</b> ${v}</li>`).join("")}</ul></div>
<div class="foot">เป็นไปตามเงื่อนไขและข้อยกเว้นของกรมธรรม์</div>
</body></html>`;

(async () => {
  const br = await p.launch();
  const pg = await br.newPage();
  await pg.setViewport({ width: 1080, height: 1080 });
  await pg.setContent(html, { waitUntil: "networkidle0" });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(dir, "tip3-1080-preview.png") });
  await br.close();
  console.log("saved tip3-1080-preview.png");
})();
