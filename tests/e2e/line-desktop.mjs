// UNL#92/#93: LINE buttons on computers open a panel (QR, copy, LINE ID) instead of LINE's message link,
// and every LINE button on /advisor carries the customer's car. Nothing is sent: line.me is blocked.
import { B, launch } from "./_env.mjs";

const b = await launch();
const errs = [];
const step = (m) => console.log("✓", m);
const must = (ok, m) => { if (!ok) throw new Error(m); };
const WIN = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36";
const IPHONE = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1";
const CAR = "/advisor?brand=isuzu&model=isuzu-d-max&year=2021&trim=1.9+Ddi&from=home";

async function open(phone, path) {
  const c = await b.newContext(phone ? { viewport: { width: 390, height: 844 }, userAgent: IPHONE, hasTouch: true } : { viewport: { width: 1440, height: 900 }, userAgent: WIN, permissions: ["clipboard-read", "clipboard-write"] });
  const line = [], events = [];
  await c.route(/line\.me/, (r) => { line.push(r.request().url()); return r.fulfill({ status: 200, contentType: "text/html", body: "blocked" }); });
  await c.route("**/api/events", (r) => { events.push(r.request().postData()); return r.fulfill({ status: 204 }); });
  const p = await c.newPage();
  p.on("pageerror", (e) => errs.push(e.message));
  await p.goto(B + path, { waitUntil: "load" });
  await p.waitForTimeout(1000);
  return { c, p, line, events };
}
const panel = (p) => p.locator("dialog[open]");

{ // computer, /advisor with a car
  const { c, p, line, events } = await open(false, CAR);
  const buttons = [["main button", p.getByRole("link", { name: /ส่งข้อมูลทาง LINE/ })], ["header", p.locator("header").getByRole("link", { name: /แอด LINE/ }).first()], ["footer", p.locator("footer").getByRole("link", { name: /คุยกับเราทาง LINE/ })]];
  for (const [name, btn] of buttons) {
    await btn.click();
    await panel(p).waitFor();
    const text = await panel(p).locator("textarea").inputValue();
    must(text.includes("รถ: Isuzu D-Max\nปีรถ: 2021\nรุ่นย่อย/เครื่องยนต์: 1.9 Ddi"), `${name}: message ${text}`);
    must(await panel(p).getByRole("img").isVisible(), `${name}: no QR`);
    if (name === "main button") {
      if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + "/panel-advisor.png" });
      await panel(p).getByRole("button", { name: "คัดลอกข้อความ" }).click();
      await panel(p).getByRole("button", { name: "คัดลอกแล้ว" }).waitFor();
      must((await p.evaluate(() => navigator.clipboard.readText())).replace(/\r/g, "") === text, "clipboard differs from the message");
      await panel(p).getByRole("button", { name: "ปิด" }).click();
    } else await p.keyboard.press("Escape");
    await p.waitForTimeout(150);
    must((await panel(p).count()) === 0, `${name}: panel did not close`);
    must(await btn.evaluate((e) => e === document.activeElement), `${name}: focus not back on the button`);
  }
  must(c.pages().length === 1 && line.length === 0, "computer still opened line.me: " + line);
  must(events.filter((e) => e.includes("contact_line")).length === 3, "each click counts once: " + events);
  must((await p.locator('main [data-qr*="/advisor?"][data-qr*="isuzu-d-max"]').count()) === 1, "page QR does not carry the car");
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + "/advisor-desktop.png" });
  step("computer: main, header and footer LINE buttons open the panel with the car; copy, close and focus work");

  // Leaving /advisor clears the car from the buttons around the page.
  await p.locator("header").getByRole("link", { name: "บทความ" }).click();
  await p.waitForURL(/\/lab/);
  await p.locator('header a[href*="/R/ti/p/"]').first().waitFor({ timeout: 5000 }).catch(() => { throw new Error("car stayed on the header button after leaving /advisor"); });
  step("computer: the car is cleared after leaving /advisor");
  await c.close();
}
{ // phone, /advisor with a car
  const { c, p, line } = await open(true, CAR);
  const bar = p.getByRole("navigation", { name: "ติดต่อเรา" }).getByRole("link", { name: /แอด LINE/ });
  must(decodeURIComponent(await bar.getAttribute("href")).includes("รถ: Isuzu D-Max\nปีรถ: 2021"), "phone bar drops the car");
  await Promise.all([c.waitForEvent("page"), bar.click()]);
  await p.waitForTimeout(500);
  must(line.length === 1 && line[0].includes("/R/oaMessage/") && (await panel(p).count()) === 0, "phone bar did not open LINE");
  step("phone: the fixed bar opens LINE with the car");
  await p.goto(B + "/advisor");
  must((await bar.getAttribute("href")).includes("/ti/p/"), "phone bar without a car should add a friend");
  step("phone: without a car the bar still opens add-friend");
  await c.close();
}
{ // computer, other prefilled buttons
  const { c, p, line } = await open(false, "/");
  await p.locator("#line-quote").getByRole("link", { name: /คุยกับเราทาง LINE/ }).click();
  await panel(p).waitFor();
  must((await panel(p).locator("textarea").inputValue()).startsWith("สวัสดี"), "home panel message");
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + "/panel-home.png" });
  await p.keyboard.press("Escape");
  const guide = p.locator('section[aria-labelledby="sim-title"]');
  await guide.locator("label").nth(1).click();
  await guide.getByRole("link", { name: /ถามเรื่องนี้ทาง LINE/ }).click();
  await panel(p).waitFor();
  if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + "/panel-event.png" });
  must(line.length === 0, "home button opened line.me");
  const box = await panel(p).boundingBox();
  must(Math.abs(box.y + box.height / 2 - 450) < 20 && Math.abs(box.x + box.width / 2 - 720) < 20, "panel is not centred: " + JSON.stringify(box));
  step("computer: homepage LINE button opens the panel");
  await c.close();
}
{ // computer, slow or failed panel download (Gemini check)
  const { c, p, line, events } = await open(false, "/");
  let mode = "slow";
  const held = [];
  // Every script asked for after the page has loaded, i.e. the panel's own files.
  await c.route(/\/_next\/static\/.*\.js/, (r) => (mode === "off" ? r.continue() : mode === "fail" ? r.abort() : new Promise((done) => held.push(() => done(r.continue())))));
  const btn = p.locator("#line-quote").getByRole("link", { name: /คุยกับเราทาง LINE/ });
  await btn.click();
  await p.waitForTimeout(300);
  must(held.length > 0, "panel files were not requested on click");
  await btn.click();
  mode = "off";
  held.forEach((go) => go());
  await panel(p).waitFor();
  must(events.filter((e) => e.includes("contact_line")).length === 1, "two clicks while loading counted twice: " + events);
  step("computer: a second click while the panel loads is not counted again");
  await c.close();

  const f = await open(false, "/");
  const stuck = [];
  let first = true;
  await f.c.route(/\/_next\/static\/.*\.js/, (r) => (first ? new Promise((done) => stuck.push(() => done(r.abort()))) : r.continue()));
  await f.p.locator("#line-quote").getByRole("link", { name: /คุยกับเราทาง LINE/ }).click();
  await f.p.waitForTimeout(300);
  first = false;
  await f.p.locator("header").getByRole("link", { name: "บทความ" }).click();
  await f.p.waitForURL(/\/lab/);
  stuck.forEach((go) => go());
  await f.p.waitForTimeout(1200);
  must(/\/lab/.test(f.p.url()) && f.line.length === 0, "failed download pulled the visitor away from the next page: " + f.p.url());
  await f.c.close();

  const g = await open(false, "/");
  await g.c.route(/\/_next\/static\/.*\.js/, (r) => r.abort());
  await g.p.locator("#line-quote").getByRole("link", { name: /คุยกับเราทาง LINE/ }).click();
  await g.p.waitForURL(/line\.me\/R\/ti\/p\//);
  step("computer: if the panel cannot load, LINE's add-friend page opens, and only while still on the page");
  await g.c.close();
}
{ // computer, shop order (skipped when no product is published locally)
  const { c, p, line } = await open(false, "/shop");
  const first = p.locator('main a[href^="/shop/"]').first();
  if (await first.count()) {
    await first.click();
    await p.waitForURL(/\/shop\/[^/]+$/);
    await p.waitForTimeout(800);
    await p.getByRole("link", { name: /สั่งซื้อทาง LINE|ถามแอดมินทาง LINE/ }).click();
    await panel(p).waitFor();
    must(/สินค้า: /.test(await panel(p).locator("textarea").inputValue()) && line.length === 0, "shop panel");
    const box = await panel(p).boundingBox();
    must(Math.abs(box.y + box.height / 2 - 450) < 20, "shop panel is not centred: " + JSON.stringify(box));
    if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + "/panel-shop.png" });
    step("computer: shop order button opens the panel with the order");
    // What the QR code opens on the phone: same option and quantity, ignoring nonsense.
    const sku = await p.locator('input[name="variant"]').last().inputValue().catch(() => null);
    const path = new URL(p.url()).pathname;
    await p.goto(`${B}${path}?${sku ? `sku=${encodeURIComponent(sku)}&` : ""}qty=3`);
    await p.waitForTimeout(800);
    must((await p.locator('input[type="number"]').inputValue()) === "3", "quantity not restored");
    if (sku) must(await p.locator('input[name="variant"]').last().isChecked(), "option not restored");
    await p.goto(`${B}${path}?sku=nope&qty=-5`);
    await p.waitForTimeout(800);
    must((await p.locator('input[type="number"]').inputValue()) === "1", "bad quantity accepted");
    step("shop: the QR address restores option and quantity");
  } else step("shop: no published product here, order panel not checked");
  await c.close();
}
await b.close();
if (errs.length) { console.error("page errors:", errs); process.exit(1); }
console.log("no page errors");
