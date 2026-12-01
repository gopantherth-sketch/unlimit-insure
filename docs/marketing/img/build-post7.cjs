// UNL FB Post 7 (ev-insurance) image · CONTENT-UNL chat · approved by Nithi 12-01 (Nithi posts).
// Base: post7-base.jpg (AI background, Nithi via Gemini). Adds Thai headline, short answer, check-list card, footer, logo.
// Text only from WEEKS-2-5-FB-2026-12.md "Post 7" (same as the live Lab article). Run: node build-post7.cjs
const p = require("D:/Digital Namecard/template/node_modules/puppeteer");
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const b64 = f => fs.readFileSync(path.join(dir, f)).toString("base64");
const bg = "data:image/jpeg;base64," + b64("post7-base.jpg");
const logo = "data:image/png;base64," + fs.readFileSync(path.join(dir, "../../../public/brand/unlimit-logo-full.png")).toString("base64");

const rows = [
  ["แบตเตอรี่", "กรมธรรม์ดูแลอย่างไรเมื่อเสียหายจากอุบัติเหตุ<br>และคิดค่าเสื่อมตามอายุแบตหรือไม่"],
  ["", "ความเสื่อมจากการใช้งานปกติ<br>มักไม่อยู่ในความคุ้มครองของประกันรถ"],
  ["", "เครื่องชาร์จที่บ้านและสายชาร์จ มีเฉพาะบางแผน"],
  ["", "ที่รับซ่อมรถ EV ในพื้นที่ของคุณ และบริการลากรถ"],
];

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1080px;position:relative;overflow:hidden;font-family:'IBM Plex Sans Thai',sans-serif;
 background:url(${bg}) center/cover no-repeat}
.logo{position:absolute;right:56px;top:52px;height:104px}
h1{position:absolute;left:86px;top:96px;font-size:64px;line-height:1.28;font-weight:700;color:#14143a;letter-spacing:-.5px}
.ans{position:absolute;left:89px;top:282px;font-size:30px;font-weight:700;color:#1A1AD6}
.card{position:absolute;left:89px;top:348px;padding:18px 28px 16px;border-radius:22px;
 background:rgba(255,255,255,.72);box-shadow:0 8px 28px rgba(26,26,214,.08)}
.card li{list-style:none;font-size:23px;line-height:1.55;color:#2b2f4a;padding:4px 0 4px 22px;position:relative}
.card li:before{content:"";position:absolute;left:0;top:16px;width:10px;height:10px;border-radius:50%;background:#1A1AD6}
.card b{color:#1A1AD6;font-weight:700}
.foot{position:absolute;left:89px;bottom:46px;font-size:21px;color:#5a5f78}
</style></head><body>
<img class="logo" src="${logo}">
<h1>ประกันรถ EV<br>ต่างจากรถน้ำมันอย่างไร</h1>
<div class="ans">พื้นฐานคล้ายกัน แต่รถไฟฟ้ามีจุดที่ควรอ่านเพิ่ม</div>
<div class="card"><ul>${rows.map(([k, v]) => `<li>${k ? `<b>${k}:</b> ` : ""}${v}</li>`).join("")}</ul></div>
<div class="foot">ความคุ้มครองจริงขึ้นกับเงื่อนไขของแต่ละกรมธรรม์</div>
</body></html>`;

(async () => {
  const br = await p.launch();
  const pg = await br.newPage();
  await pg.setViewport({ width: 1080, height: 1080 });
  await pg.setContent(html, { waitUntil: "networkidle0" });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(dir, "post7-1080-preview.png") });
  await br.close();
  console.log("saved post7-1080-preview.png");
})();
