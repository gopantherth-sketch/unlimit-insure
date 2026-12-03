// UNL FB promo 1 · cartoon version of C3 · CONTENT-UNL chat · 2026-12-04 · approved by Nithi 12-04, QR scan checked by Nithi.
// Base: promo1-toon-base.jpg (Gemini 3D cartoon, Nithi 12-04). Same text as C3: price + MSIG kept, payment terms -> chat.
// v2 (12-04): phone removed, LINE QR added in the card, sparkles + sticker touches (Nithi asked).
// Run: node build-promo1-toon.cjs
const p = require("D:/Digital Namecard/template/node_modules/puppeteer");
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const bg = "data:image/jpeg;base64," + fs.readFileSync(path.join(dir, "promo1-toon-base.jpg")).toString("base64");
const logo = "data:image/png;base64," + fs.readFileSync(path.join(dir, "../../../public/brand/unlimit-logo-full.png")).toString("base64");

const qr = "data:image/jpeg;base64," + fs.readFileSync(path.join(dir, "line-qr.jpg")).toString("base64");
const html = `<!doctype html><html><head><meta charset="utf-8">
<link href="https://fonts.googleapis.com/css2?family=Mitr:wght@400;500;600&display=swap" rel="stylesheet">
<style>
*{margin:0;padding:0;box-sizing:border-box}
body{width:1080px;height:1080px;position:relative;overflow:hidden;font-family:'Mitr',sans-serif;background:url(${bg}) center/cover no-repeat}
.card{position:absolute;left:44px;right:44px;top:36px;height:436px;background:#fff;border-radius:40px;box-shadow:0 12px 0 rgba(26,26,214,.14),0 16px 36px rgba(20,20,58,.12);overflow:hidden}
.card:before{content:"";position:absolute;left:-60px;bottom:-80px;width:220px;height:220px;border-radius:50%;background:#eef0ff}
.card:after{content:"";position:absolute;right:210px;top:-70px;width:150px;height:150px;border-radius:50%;background:#fff3e8}
.dots{position:absolute;left:300px;top:60px;width:120px;height:40px;background-image:radial-gradient(#d8dbff 3px,transparent 3.5px);background-size:20px 20px}
.logo{position:absolute;right:88px;top:58px;height:78px}
.tag{position:absolute;left:84px;top:56px;font-size:24px;font-weight:500;color:#fff;background:#ff8a3d;border-radius:999px;padding:4px 20px;transform:rotate(-3deg);box-shadow:0 4px 0 #d9661c}
h1{position:absolute;left:82px;top:118px;font-size:64px;font-weight:600;color:#14143a;line-height:1.3}
.wave{position:absolute;left:86px;top:196px}
.models{position:absolute;left:84px;top:218px;font-size:29px;color:#2b2f4a}
.ins{position:absolute;left:84px;top:262px;font-size:23px;color:#5a5f78}
.ins b{font-weight:600;color:#14143a}
.pill{position:absolute;left:78px;top:310px;background:#1A1AD6;color:#fff;border-radius:30px;padding:4px 30px 10px;line-height:1.1;transform:rotate(-2deg);box-shadow:0 8px 0 #0f0f8a}
.pill .n{font-size:96px;font-weight:600}
.pill .u{font-size:36px;margin-left:10px}
.qr{position:absolute;right:76px;top:150px;width:214px;padding:12px 12px 8px;background:#fff;border:4px solid #06c755;border-radius:26px;box-shadow:0 6px 0 #049a42;text-align:center}
.qr img{width:182px;height:182px;display:block;margin:0 auto}
.qr .t{font-size:21px;font-weight:600;color:#06a648;margin-top:2px}
.sp{position:absolute}
.bar{position:absolute;left:44px;right:44px;top:932px;height:80px;display:flex;align-items:center;justify-content:center;gap:14px;background:#1A1AD6;border-radius:999px;color:#fff;font-size:29px;box-shadow:0 8px 0 #0f0f8a}
.bar .s{color:#c9cbff;font-size:26px}
.bar .l{background:#06c755;border-radius:12px;padding:0 12px;font-size:24px;font-weight:600}
.foot{position:absolute;left:0;right:0;bottom:16px;text-align:center;font-size:19px;color:#2b2f4a}
</style></head><body>
<div class="card"></div><div class="dots"></div>
<img class="logo" src="${logo}">
<div class="tag">โปรเบี้ยประกันรถ</div>
<h1>ประกันชั้น 1 ซ่อมอู่</h1>
<div class="models">Toyota Yaris 2022 · Honda City 2021</div>
<div class="ins">รับประกันโดย <b>บ.เอ็มเอสไอจี</b></div>
<div class="pill"><span class="n">9,890</span><span class="u">บาท/ปี</span></div>
<div class="qr"><img src="${qr}"><div class="t">สแกนทัก LINE</div></div>
<svg class="sp" style="left:556px;top:276px;width:34px;height:34px;transform:rotate(0deg)" viewBox="0 0 24 24"><path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill="#ffc93c"/></svg><svg class="sp" style="left:598px;top:318px;width:18px;height:18px;transform:rotate(0deg)" viewBox="0 0 24 24"><path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill="#ff8a3d"/></svg><svg class="sp" style="left:36px;top:250px;width:22px;height:22px;transform:rotate(0deg)" viewBox="0 0 24 24"><path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill="#ffc93c"/></svg><svg class="sp" style="left:760px;top:60px;width:20px;height:20px;transform:rotate(15deg)" viewBox="0 0 24 24"><path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill="#ff8a3d"/></svg><svg class="sp" style="left:40px;top:560px;width:26px;height:26px;transform:rotate(0deg)" viewBox="0 0 24 24"><path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill="#ffffff"/></svg><svg class="sp" style="left:1020px;top:520px;width:22px;height:22px;transform:rotate(0deg)" viewBox="0 0 24 24"><path d="M12 0C13 7 17 11 24 12C17 13 13 17 12 24C11 17 7 13 0 12C7 11 11 7 12 0Z" fill="#ffc93c"/></svg>
<div class="bar"><span class="s">สอบถามวิธีชำระเบี้ยทางแชท</span><span class="l">LINE</span>@unlimit.insure</div>
<div class="foot">เบี้ยและความคุ้มครองเป็นไปตามเงื่อนไขและข้อยกเว้นของกรมธรรม์</div>
</body></html>`;

(async () => {
  const br = await p.launch();
  const pg = await br.newPage();
  await pg.setViewport({ width: 1080, height: 1080 });
  await pg.setContent(html, { waitUntil: "networkidle0" });
  await pg.evaluate(() => document.fonts.ready);
  await pg.screenshot({ path: path.join(dir, "promo1-toon2-1080-preview.png") });
  await br.close();
  console.log("saved promo1-toon2-1080-preview.png");
})();
