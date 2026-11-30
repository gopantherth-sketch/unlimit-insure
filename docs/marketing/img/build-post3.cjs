// UNL FB Post 3 (type1-vs-2plus) image · CONTENT-UNL chat · 2026-11-30 · approved by Nithi 11-30 (Nithi posts).
// Base: post3-base.jpg (AI background, Nithi via Gemini). Adds Thai headline, key difference, 2-row compare card, pedestal labels, footer, logo.
// Text only from WEEKS-2-5-FB-2026-12.md "Post 3" (same as the live Lab article). Run: node build-post3.cjs
const p = require("D:/Digital Namecard/template/node_modules/puppeteer");
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const b64 = f => fs.readFileSync(path.join(dir, f)).toString("base64");
const bg = "data:image/jpeg;base64," + b64("post3-base.jpg");
const logo = "data:image/png;base64," + fs.readFileSync(path.join(dir, "../../../public/brand/unlimit-logo-full.png")).toString("base64");

// pedestal front-face centres on the 1080 canvas
const peds = [
  { x: 800, y: 778, label: "1", color: "#fff" },
  { x: 921, y: 845, label: "2+", color: "#1A1AD6" },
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
.card{position:absolute;left:89px;top:358px;padding:18px 28px;border-radius:22px;
 background:rgba(255,255,255,.72);box-shadow:0 8px 28px rgba(26,26,214,.08)}
.row{display:flex;align-items:center;gap:16px;font-size:25px;line-height:1.5;color:#2b2f4a;padding:6px 0}
.tag{flex:none;min-width:92px;text-align:center;font-weight:700;font-size:22px;border-radius:999px;padding:3px 14px}
.t1{background:#1A1AD6;color:#fff}.t2{background:#c9d2fb;color:#1A1AD6}
.ped{position:absolute;transform:translate(-50%,-50%);text-align:center;line-height:1}
.ped .t{display:block;font-size:20px;font-weight:500}
.ped .n{display:block;font-size:46px;font-weight:700;line-height:1.15}
.foot{position:absolute;left:89px;bottom:46px;font-size:21px;color:#5a5f78}
</style></head><body>
<img class="logo" src="${logo}">
<h1>ประกันชั้น 1 กับ 2+<br>ต่างกันตรงไหน</h1>
<div class="ans">จุดที่ต่างกันชัดคือการชนแบบไม่มีคู่กรณี</div>
<div class="card">
 <div class="row"><span class="tag t1">ชั้น 1</span><span>โดยทั่วไปดูแล เช่น ถอยชนเสา เฉี่ยวกำแพง</span></div>
 <div class="row"><span class="tag t2">ชั้น 2+</span><span>มักไม่ดูแลกรณีนี้</span></div>
</div>
${peds.map(d => `<div class="ped" style="left:${d.x}px;top:${d.y}px;color:${d.color}"><span class="t">ชั้น</span><span class="n">${d.label}</span></div>`).join("")}
<div class="foot">ความคุ้มครองจริงขึ้นกับเงื่อนไขของแต่ละกรมธรรม์</div>
</body></html>`;

(async () => {
  const br = await p.launch();
  const pg = await br.newPage();
  await pg.setViewport({ width: 1080, height: 1080 });
  await pg.setContent(html, { waitUntil: "networkidle0" });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(dir, "post3-1080-preview.png") });
  await br.close();
  console.log("saved post3-1080-preview.png");
})();
