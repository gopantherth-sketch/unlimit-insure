// UNL FB Post 4 (what-is-excess) image · CONTENT-UNL chat · 2026-11-30 · approved by Nithi 11-30 (Nithi posts).
// Base: post4-base.jpg (AI background, Nithi via Gemini). Adds Thai headline, short definition, 2-point card, footer, logo.
// Text only from WEEKS-2-5-FB-2026-12.md "Post 4" (same as the live Lab article). Run: node build-post4.cjs
const p = require("D:/Digital Namecard/template/node_modules/puppeteer");
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const b64 = f => fs.readFileSync(path.join(dir, f)).toString("base64");
const bg = "data:image/jpeg;base64," + b64("post4-base.jpg");
const logo = "data:image/png;base64," + fs.readFileSync(path.join(dir, "../../../public/brand/unlimit-logo-full.png")).toString("base64");

const points = [
  "บางแผนให้เลือกรับค่าเสียหายส่วนแรก เพื่อแลกกับเบี้ยที่ถูกลง",
  "ถ้าค่าซ่อมครั้งนั้นน้อยกว่าค่าเสียหายส่วนแรก คุณจ่ายเองทั้งหมด",
];

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1080px;position:relative;overflow:hidden;font-family:'IBM Plex Sans Thai',sans-serif;
 background:url(${bg}) center/cover no-repeat}
.logo{position:absolute;right:56px;top:52px;height:104px}
h1{position:absolute;left:86px;top:96px;font-size:64px;line-height:1.28;font-weight:700;color:#14143a;letter-spacing:-.5px}
h1 small{font-size:44px;font-weight:500;color:#5a5f78}
.ans{position:absolute;left:89px;top:282px;width:820px;font-size:31px;line-height:1.4;font-weight:700;color:#1A1AD6}
.card{position:absolute;left:89px;top:362px;padding:18px 28px;border-radius:22px;
 background:rgba(255,255,255,.72);box-shadow:0 8px 28px rgba(26,26,214,.08)}
.card li{list-style:none;font-size:24px;line-height:1.75;color:#2b2f4a;padding-left:34px;position:relative}
.card li:before{content:"";position:absolute;left:4px;top:15px;width:12px;height:12px;border-radius:50%;background:#1A1AD6}
.foot{position:absolute;left:89px;bottom:46px;font-size:21px;color:#5a5f78}
</style></head><body>
<img class="logo" src="${logo}">
<h1>ค่าเสียหายส่วนแรก <small>(Excess)</small><br>คืออะไร</h1>
<div class="ans">สั้น ๆ คือเงินที่คุณจ่ายเองก่อนในแต่ละครั้งที่เคลม</div>
<div class="card"><ul>${points.map(s => `<li>${s}</li>`).join("")}</ul></div>
<div class="foot">เป็นไปตามเงื่อนไขของแต่ละกรมธรรม์</div>
</body></html>`;

(async () => {
  const br = await p.launch();
  const pg = await br.newPage();
  await pg.setViewport({ width: 1080, height: 1080 });
  await pg.setContent(html, { waitUntil: "networkidle0" });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(dir, "post4-1080-preview.png") });
  await br.close();
  console.log("saved post4-1080-preview.png");
})();
