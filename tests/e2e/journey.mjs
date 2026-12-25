import { B, launch } from "./_env.mjs";

// Public LINE-first journey: car details go to an advisor; mock products stay off the site.
const b = await launch();
const p = await (await b.newContext({ viewport: { width: 390, height: 844 } })).newPage();
const errs = [];
p.on("pageerror", (e) => errs.push(e.message));
const step = (message) => console.log("✓", message);
const checkAdvisor = async (path) => {
  await p.goto(B + path);
  if (new URL(p.url()).pathname !== "/advisor") throw new Error(`${path} exposed public product data: ${p.url()}`);
};

await p.goto(B + "/");
const bar = p.getByRole("navigation", { name: "ติดต่อเรา" });
if ((await bar.getByRole("link", { name: /โทรหาเรา/ }).getAttribute("href")) !== "tel:+66914445542") throw new Error("mobile bar tel link");
if (!(await bar.getByRole("link", { name: /แอด LINE/ }).getAttribute("href"))?.startsWith("https://line.me/R/ti/p/%40unlimit.insure")) throw new Error("mobile bar LINE link");
step("mobile contact bar: LINE + tel");
const homeText = await p.locator("main").innerText();
if (/890,000|850,000|930,000|ชั้น 1 ซ่อมศูนย์ Plus|อยู่ในความคุ้มครอง/.test(homeText)) throw new Error("mock plan data shown on home");
step("home has no mock plans or coverage verdicts");

const guide = p.locator('section[aria-labelledby="sim-title"]');
await guide.locator("label").filter({ hasText: "น้ำท่วม" }).click();
const guideText = await guide.innerText();
if (/890,000|850,000|930,000|2,000|อยู่ในความคุ้มครอง|วงเงินสูงสุด/.test(guideText)) throw new Error("mock coverage result shown in event guide");
const eventHref = await guide.getByRole("link", { name: /ถามเรื่องนี้ทาง LINE/ }).getAttribute("href");
if (!eventHref || !decodeURIComponent(eventHref).includes("น้ำท่วม")) throw new Error("event missing from LINE message");
step("event guide: no mock verdict; selected event in LINE message");

// UNL#91: the form starts empty and says what is missing on tap.
const car = p.locator("#quick-quote-panel");
for (const name of ["ยี่ห้อรถ", "รุ่นรถ", "ปีรถ"]) if (await car.getByLabel(name, { exact: true }).inputValue()) throw new Error(`home form prefilled: ${name}`);
await p.getByRole("button", { name: "ให้ที่ปรึกษาช่วยดู" }).click();
if (!(await car.getByRole("alert").isVisible()) || /\/advisor/.test(p.url())) throw new Error("empty car form did not stop with a message");
step("home car form starts empty and asks for the car");
await p.getByRole("tab", { name: "ประกันรถ EV" }).click();
for (const name of ["ยี่ห้อรถ", "รุ่นรถ", "ปีรถ"]) if (await car.getByLabel(name, { exact: true }).inputValue()) throw new Error(`EV form prefilled: ${name}`);
await p.getByRole("button", { name: "ให้ที่ปรึกษาช่วยดู" }).click();
if (!(await car.getByRole("alert").isVisible()) || /\/advisor/.test(p.url())) throw new Error("empty EV form did not stop with a message");
step("home EV form starts empty too");
await p.getByRole("tab", { name: "ประกันรถยนต์" }).click();
await car.getByLabel("ยี่ห้อรถ", { exact: true }).selectOption("toyota");
await car.getByLabel("รุ่นรถ", { exact: true }).selectOption("toyota-corolla-cross");
await car.getByLabel("ปีรถ", { exact: true }).selectOption("2025");
await p.getByLabel(/รุ่นย่อย/).first().fill("  1.8 Hybrid <b>Premium</b>  ");
await p.getByRole("button", { name: "ให้ที่ปรึกษาช่วยดู" }).click();
await p.waitForURL(/\/advisor/);
const advisorUrl = new URL(p.url());
const lineHref = await p.getByRole("link", { name: /ส่งข้อมูลทาง LINE/ }).getAttribute("href");
const message = decodeURIComponent(lineHref?.split("?")[1] ?? "");
for (const line of ["ขอราคาประกันรถยนต์ (จากเว็บไซต์)", "รถ: Toyota Corolla Cross", "ปีรถ: 2025", "รุ่นย่อย/เครื่องยนต์: 1.8 Hybrid b Premium /b", "ประเภทประกัน: (ชั้น 1 / 2+ / 3+)", "(จากหน้า: หน้าแรก)"]) {
  if (!message.includes(line)) throw new Error(`advisor LINE message lacks "${line}": ` + message);
}
if (message.includes("<") || message.includes(">")) throw new Error("sub-model not sanitised: " + message);
if (message.includes("ชั้น 1 ซ่อมศูนย์ Plus")) throw new Error("mock plan in advisor LINE message");
if (await p.locator("main form").count()) throw new Error("advisor still has a form");
step("car + sub-model → advisor LINE message (sanitised); no form or mock plan");

// UNL#94: 2027 and 2015 pickups are choosable; a car that is not in the lists is typed and reaches LINE.
const lineText = async () => decodeURIComponent((await p.getByRole("link", { name: /ส่งข้อมูลทาง LINE/ }).getAttribute("href"))?.split("?")[1] ?? "");
const send = () => p.getByRole("button", { name: "ให้ที่ปรึกษาช่วยดู" }).click();
const pick = (label, value) => car.getByLabel(label, { exact: true }).selectOption(value);
const home = async () => { await p.goto(B + "/"); await p.waitForLoadState("networkidle"); };
await home();
await pick("ยี่ห้อรถ", "isuzu");
await pick("รุ่นรถ", "isuzu-d-max");
for (const y of ["2027", "2015"]) await pick("ปีรถ", y);
await pick("ปีรถ", "__typed");
const box = car.getByLabel("พิมพ์ยี่ห้อ รุ่น และปีรถ");
if ((await box.inputValue()) !== "Isuzu D-Max ") throw new Error("typed box not prefilled: " + (await box.inputValue()));
await car.getByRole("button", { name: "กลับไปเลือกจากรายการ" }).click();
if ((await car.getByLabel("รุ่นรถ", { exact: true }).inputValue()) !== "isuzu-d-max") throw new Error("choice lost after going back");
await pick("ยี่ห้อรถ", "__typed");
await box.fill("   <> ");
await send();
if (!(await car.getByRole("alert").innerText()).includes("กรุณาพิมพ์") || /\/advisor/.test(p.url())) throw new Error("empty typed car was sent");
await box.fill("BMW 320d ปี 2018");
if (process.env.SHOT) await p.screenshot({ path: process.env.SHOT + "/typed-home.png" });
await send();
await p.waitForURL(/\/advisor\?car=/);
await p.getByText("สิ่งที่คุณเลือกไว้").waitFor();
const typed = await lineText();
if (!typed.includes("รถ: BMW 320d ปี 2018\nรุ่นย่อย") || !typed.includes("(จากหน้า: หน้าแรก)")) throw new Error("typed car message: " + typed);
step("car not in the lists is typed and reaches the LINE message");
await home();
await pick("ยี่ห้อรถ", "isuzu");
await p.getByRole("link", { name: /ไม่เจอรุ่นรถของคุณ/ }).click();
await p.waitForURL(/\/advisor\?car=Isuzu/);
await p.getByText("สิ่งที่คุณเลือกไว้").waitFor();
if (!(await lineText()).includes("รถ: Isuzu\nปีรถ: ")) throw new Error("help link message: " + (await lineText()));
step("help link carries what was chosen");

for (const path of ["/quote", "/quote/results", "/compare", "/plans/a-type1-dealer", "/buy/a-type1-dealer"]) {
  await checkAdvisor(path);
}
step("old product routes → advisor");

advisorUrl.pathname = "/quote";
await p.goto(advisorUrl.href);
if (new URL(p.url()).searchParams.get("trim") !== advisorUrl.searchParams.get("trim")) throw new Error("/quote redirect dropped the sub-model: " + p.url());
step("/quote redirect keeps car and sub-model");

await p.goto(B + "/insurance/toyota/toyota-corolla-cross");
if (await p.getByRole("heading", { name: /ตัวอย่างแพ็กเกจ/ }).count()) throw new Error("mock product card on model page");
if (!(await p.getByRole("link", { name: /ถามประกันสำหรับ/ }).getAttribute("href"))?.startsWith("/advisor")) throw new Error("model page CTA does not reach advisor");
await p.getByRole("link", { name: /ถามประกันสำหรับ/ }).click();
await p.waitForURL(/\/advisor/);
const modelMessage = decodeURIComponent((await p.getByRole("link", { name: /ส่งข้อมูลทาง LINE/ }).getAttribute("href"))?.split("?")[1] ?? "");
if (!modelMessage.includes("ปีรถ: \n") || !modelMessage.includes("(จากหน้า: Toyota Corolla Cross)")) throw new Error("model page LINE message: " + modelMessage);
step("model page → advisor: year left blank, source page named");
step("model page has guidance and advisor CTA, no mock plan cards");

await p.goto(B + "/lab/type1-vs-2plus");
if (!(await p.getByRole("heading", { name: "ถามเรื่องนี้กับที่ปรึกษา" }).count())) throw new Error("Lab still shows mock product comparison");
step("Lab tool shows advisor prompt");

await p.goto(B + "/garage");
if (!p.url().endsWith("/claims")) throw new Error("/garage should redirect to /claims");
step("/garage → /claims");

console.log(errs.length ? "PAGE ERRORS:\n" + errs.join("\n") : "no page errors");
await b.close();
if (errs.length) process.exit(1);
