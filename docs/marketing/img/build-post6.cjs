// UNL FB Post 6 (flood-cover) image · CONTENT-UNL chat · 2026-11-30 · approved by Nithi 11-30 (Nithi posts).
// Base: post6-base.jpg (AI background, Nithi via Gemini; car stays dry, no flood damage). Adds Thai headline, short answer, steps card, footer, logo.
// Text only from WEEKS-2-5-FB-2026-12.md "Post 6" (same as the live Lab article). Run: node build-post6.cjs
const p = require("D:/Digital Namecard/template/node_modules/puppeteer");
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const b64 = f => fs.readFileSync(path.join(dir, f)).toString("base64");
const bg = "data:image/jpeg;base64," + b64("post6-base.jpg");
const logo = "data:image/png;base64," + fs.readFileSync(path.join(dir, "../../../public/brand/unlimit-logo-full.png")).toString("base64");

const steps = [
  "ไม่ควรสตาร์ทเครื่องทันที",
  "ถ่ายรูปสภาพรถและระดับน้ำไว้",
  "ติดต่อบริษัทประกันตามช่องทางในกรมธรรม์",
];

const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;500;700&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1080px;position:relative;overflow:hidden;font-family:'IBM Plex Sans Thai',sans-serif;
 background:url(${bg}) center/cover no-repeat}
.logo{position:absolute;right:56px;top:52px;height:104px}
h1{position:absolute;left:86px;top:96px;font-size:66px;line-height:1.28;font-weight:700;color:#14143a;letter-spacing:-.5px}
.ans{position:absolute;left:89px;top:288px;font-size:30px;font-weight:700;color:#1A1AD6}
.card{position:absolute;left:89px;top:356px;padding:18px 24px 16px;border-radius:22px;
 background:rgba(255,255,255,.72);box-shadow:0 8px 28px rgba(26,26,214,.08)}
.card .h{font-size:24px;font-weight:700;color:#14143a;margin-bottom:6px}
.card li{list-style:none;font-size:22px;line-height:1.75;color:#2b2f4a;padding-left:36px;position:relative}
.card li:before{content:"";position:absolute;left:0;top:10px;width:24px;height:24px;border-radius:50%;background:#1A1AD6}
.card li:after{content:"";position:absolute;left:8px;top:15px;width:6px;height:11px;border:solid #fff;border-width:0 3px 3px 0;transform:rotate(45deg)}
.foot{position:absolute;left:89px;bottom:46px;font-size:21px;color:#5a5f78}
</style></head><body>
<img class="logo" src="${logo}">
<h1>รถน้ำท่วม<br>ประกันคุ้มครองไหม</h1>
<div class="ans">ไม่ใช่ทุกแผนที่รวมความคุ้มครองน้ำท่วม</div>
<div class="card"><div class="h">ถ้าน้ำท่วมถึงตัวรถ</div><ul>${steps.map(s => `<li>${s}</li>`).join("")}</ul></div>
<div class="foot">การพิจารณาความคุ้มครองเป็นไปตามเงื่อนไขของบริษัทประกัน</div>
</body></html>`;

(async () => {
  const br = await p.launch();
  const pg = await br.newPage();
  await pg.setViewport({ width: 1080, height: 1080 });
  await pg.setContent(html, { waitUntil: "networkidle0" });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(dir, "post6-1080-preview.png") });
  await br.close();
  console.log("saved post6-1080-preview.png");
})();
