// UNL FB Post 5 (dealer-vs-garage) image · CONTENT-UNL chat · 2026-11-30 · approved by Nithi 11-30 (Nithi posts).
// Base: post5-base.jpg (AI background, Nithi via Gemini). Adds Thai headline, short answer, decision card, footer, logo.
// Text only from WEEKS-2-5-FB-2026-12.md "Post 5" (same as the live Lab article). Run: node build-post5.cjs
const p = require("D:/Digital Namecard/template/node_modules/puppeteer");
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const b64 = f => fs.readFileSync(path.join(dir, f)).toString("base64");
const bg = "data:image/jpeg;base64," + b64("post5-base.jpg");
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
h1{position:absolute;left:86px;top:96px;font-size:66px;line-height:1.28;font-weight:700;color:#14143a;letter-spacing:-.5px}
.ans{position:absolute;left:89px;top:286px;font-size:32px;font-weight:700;color:#1A1AD6}
.card{position:absolute;left:89px;top:358px;padding:20px 30px 18px;border-radius:22px;
 background:rgba(255,255,255,.72);box-shadow:0 8px 28px rgba(26,26,214,.08)}
.card .h{font-size:24px;font-weight:700;color:#14143a;margin-bottom:6px}
.card li{list-style:none;font-size:23px;line-height:1.7;color:#2b2f4a;padding-left:22px;position:relative}
.card li:before{content:"";position:absolute;left:0;top:15px;width:10px;height:10px;border-radius:50%;background:#1A1AD6}
.card b{color:#1A1AD6;font-weight:700}
.foot{position:absolute;left:89px;bottom:46px;font-size:21px;color:#5a5f78}
</style></head><body>
<img class="logo" src="${logo}">
<h1>ซ่อมศูนย์ กับ ซ่อมอู่<br>เลือกแบบไหนดี</h1>
<div class="ans">ที่ต่างคือสถานที่ซ่อมและเบี้ย</div>
<div class="card"><div class="h">เรื่องที่คนส่วนใหญ่ใช้ตัดสินใจ</div><ul>${rows.map(([k, v]) => `<li><b>${k}:</b> ${v}</li>`).join("")}</ul></div>
<div class="foot">เป็นไปตามเงื่อนไขและข้อยกเว้นของกรมธรรม์</div>
</body></html>`;

(async () => {
  const br = await p.launch();
  const pg = await br.newPage();
  await pg.setViewport({ width: 1080, height: 1080 });
  await pg.setContent(html, { waitUntil: "networkidle0" });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(dir, "post5-1080-preview.png") });
  await br.close();
  console.log("saved post5-1080-preview.png");
})();
