// UNL FB Post 8 (ev-claims) image · CONTENT-UNL chat · approved by Nithi 12-01 (Nithi posts).
// Base: post8-base.jpg (AI background, Nithi via Gemini; clean car on a lift, no smoke or damage). Adds Thai headline, short answer, difference card, footer, logo.
// Text only from WEEKS-2-5-FB-2026-12.md "Post 8" (same as the live Lab article). Run: node build-post8.cjs
const p = require("D:/Digital Namecard/template/node_modules/puppeteer");
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const b64 = f => fs.readFileSync(path.join(dir, f)).toString("base64");
const bg = "data:image/jpeg;base64," + b64("post8-base.jpg");
const logo = "data:image/png;base64," + fs.readFileSync(path.join(dir, "../../../public/brand/unlimit-logo-full.png")).toString("base64");

const rows = [
  "อาจต้องตรวจแบตเตอรี่และระบบไฟฟ้าแรงสูงหลังการชน<br>แม้ภายนอกดูเสียหายไม่มาก",
  "บางพื้นที่มีที่รับซ่อมรถ EV น้อยกว่า<br>และอะไหล่บางชิ้นอาจต้องรอนานกว่า",
];

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1080px;position:relative;overflow:hidden;font-family:'IBM Plex Sans Thai',sans-serif;
 background:url(${bg}) center/cover no-repeat}
.logo{position:absolute;right:56px;top:52px;height:104px}
h1{position:absolute;left:86px;top:88px;font-size:62px;line-height:1.28;font-weight:700;color:#14143a;letter-spacing:-.5px}
.ans{position:absolute;left:89px;top:262px;font-size:27px;font-weight:700;color:#1A1AD6}
.card{position:absolute;left:89px;top:314px;padding:16px 26px 14px;border-radius:22px;
 background:rgba(255,255,255,.72);box-shadow:0 8px 28px rgba(26,26,214,.08)}
.card .h{font-size:23px;font-weight:700;color:#14143a;margin-bottom:2px}
.card li{list-style:none;font-size:22px;line-height:1.5;color:#2b2f4a;padding:3px 0 3px 22px;position:relative}
.card li:before{content:"";position:absolute;left:0;top:14px;width:10px;height:10px;border-radius:50%;background:#1A1AD6}
.foot{position:absolute;left:89px;bottom:46px;font-size:21px;color:#5a5f78}
</style></head><body>
<img class="logo" src="${logo}">
<h1>รถ EV เคลมประกัน<br>ต่างจากรถทั่วไปไหม</h1>
<div class="ans">ขั้นตอนหลักเหมือนเดิม: แจ้งบริษัทประกัน ทำตามที่เจ้าหน้าที่แนะนำ</div>
<div class="card"><div class="h">ที่อาจต่างออกไป</div><ul>${rows.map(s => `<li>${s}</li>`).join("")}</ul></div>
<div class="foot">เป็นไปตามเงื่อนไขและข้อยกเว้นของกรมธรรม์</div>
</body></html>`;

(async () => {
  const br = await p.launch();
  const pg = await br.newPage();
  await pg.setViewport({ width: 1080, height: 1080 });
  await pg.setContent(html, { waitUntil: "networkidle0" });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(dir, "post8-1080-preview.png") });
  await br.close();
  console.log("saved post8-1080-preview.png");
})();
