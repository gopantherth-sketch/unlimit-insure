import { describe, expect, it } from "vitest";
import { contact } from "@/content/contact";
import { advisorPropsFromParams } from "@/lib/advisor-params";
import { mockCatalog } from "@/lib/data";
import { CAR_MAX, namesYear, parseCar, withJourney } from "@/lib/params";
import { yearsForModel } from "@/lib/vehicle";

// UNL#94: 2027 and older pickups in the lists; a car outside them is typed and reaches the LINE message.

const cars = { "isuzu/isuzu-d-max": { name: "Isuzu D-Max", ev: false, yearFrom: 2015, yearTo: 2027 } };
const props = (raw: Record<string, string>) => advisorPropsFromParams(raw, cars, {});
const now = new Date("2026-12-26T03:00:00Z");

describe("catalogue years", () => {
  it.each(["isuzu-d-max", "mitsubishi-triton", "nissan-navara", "mazda-bt-50", "ford-ranger"])("%s runs from 2027 back to 2015", (id) => {
    const years = yearsForModel(mockCatalog.models.find((m) => m.id === id)!, 2026);
    expect([years[0], years.at(-1)]).toEqual([2027, 2015]);
  });
  it("no model still stops at 2026", () => {
    expect(mockCatalog.models.filter((m) => m.yearTo === 2026)).toEqual([]);
  });
});

describe("typed car", () => {
  it("is cleaned, capped and never empty", () => {
    expect(parseCar({ car: "Honda\n<b>Jazz</b>" })).toBe("Honda b Jazz /b");
    expect(parseCar({ car: "   <> " })).toBeUndefined();
    expect(parseCar({ car: "x".repeat(500) })).toHaveLength(CAR_MAX);
  });

  it("goes in the address only without a listed car", () => {
    expect(withJourney("/advisor", { car: "BMW 320d 2018", from: "home" })).toBe("/advisor?car=BMW+320d+2018&from=home");
    expect(withJourney("/advisor", { vehicle: { brandId: "isuzu", modelId: "isuzu-d-max", year: 2027 }, car: "other" })).not.toContain("car=");
    expect(withJourney("/advisor", { car: "  " })).toBe("/advisor");
  });

  it("is shown on /advisor and carried to the phone", () => {
    const p = props({ car: "BMW 320d 2018", from: "home" });
    expect(p.car).toEqual({ name: "BMW 320d 2018", ev: false, year: null, trim: null, typed: true });
    expect(p.phoneUrl).toContain("/advisor?car=BMW+320d+2018&from=home");
    expect(p.context.vehicle).toBeNull();
  });

  it("loses to a valid listed car", () => {
    const p = props({ brand: "isuzu", model: "isuzu-d-max", year: "2015", car: "Other Car" });
    expect(p.car).toMatchObject({ name: "Isuzu D-Max", year: 2015 });
    expect(p.phoneUrl).not.toContain("car=");
  });

  it.each([
    ["Toyota Yaris 2569", true],
    ["BMW 320d ปี 2018", true],
    ["Isuzu D-Max 1900", false],
    ["Mitsubishi Triton 2500", false],
    ["NETA V", false],
    ["BMW 320d พ.ศ.2565", true],
    ["BMW 320d ค.ศ.2022", true],
    ["BMW 320d ปี 2018, ดีเซล", true],
    ["BMW 320d ปี 2018.", true],
    ["Honda Accord 2000cc", false],
    ["Toyota Camry 2000 ซีซี", false],
  ])("%s names a year: %s", (text, expected) => {
    expect(namesYear(text, now)).toBe(expected);
  });

  it("drops the empty year line only when the text has the year", () => {
    const m = (car: string) => contact.messages.quoteRequest({ car, year: null, yearInCar: namesYear(car, now) });
    expect(m("BMW 320d 2018")).toContain("รถ: BMW 320d 2018\nรุ่นย่อย");
    expect(m("NETA V")).toContain("รถ: NETA V\nปีรถ: \nรุ่นย่อย");
  });
});
