import { describe, expect, it } from "vitest";
import { advisorPropsFromParams, toRawParams } from "@/lib/advisor-params";
import { isPhone } from "@/lib/contact";
import { labArticles } from "@/content/lab";
import { SITE_URL } from "@/lib/site";

const cars = { "isuzu/isuzu-d-max": { name: "Isuzu D-Max", ev: false, yearFrom: 2019, yearTo: 2026 } };
const props = (q: string) => advisorPropsFromParams(toRawParams(q), cars, { "plan-a": "แผน A" });

describe("LINE message links by device (UNL#92)", () => {
  it.each([
    ["Windows Chrome", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0.0.0 Safari/537.36", 0, false],
    ["Windows touch laptop", "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0.0.0 Safari/537.36", 10, false],
    ["Mac", "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/18.0 Safari/605.1.15", 0, false],
    ["iPad as Mac", "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) Version/18.0 Safari/605.1.15", 5, true],
    ["iPhone", "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X)", 5, true],
    ["Android in LINE", "Mozilla/5.0 (Linux; Android 15; Pixel 8; wv) Line/14.0.0", 5, true],
  ])("%s", (_n, userAgent, maxTouchPoints, phone) => expect(isPhone({ userAgent, maxTouchPoints })).toBe(phone));
});

describe("/advisor address for the phone (UNL#93)", () => {
  it("carries the car, sub-model and source, and nothing unknown", () => {
    const u = new URL(props("brand=isuzu&model=isuzu-d-max&year=2021&trim=1.9+Ddi+%26+A%2FT&from=home&fbclid=x&plans=plan-a,bad").phoneUrl!);
    expect(u.origin + u.pathname).toBe(`${SITE_URL}/advisor`);
    expect(Object.fromEntries(u.searchParams)).toEqual({ brand: "isuzu", model: "isuzu-d-max", year: "2021", trim: "1.9 Ddi & A/T", plans: "plan-a", from: "home" });
  });
  it("opens the same message on the phone", () => {
    for (const q of ["brand=isuzu&model=isuzu-d-max&year=2021&trim=x&from=home", "brand=isuzu&model=isuzu-d-max&year=2025&from=model"]) {
      const a = props(q);
      expect(props(new URL(a.phoneUrl!).search.slice(1))).toEqual(a);
    }
  });
  it("is absent without a valid car", () => {
    expect(props("").phoneUrl).toBeUndefined();
    expect(props("brand=isuzu&model=isuzu-d-max&year=2010").phoneUrl).toBeUndefined();
  });
});

it("held Lab articles are not on the site", () => {
  expect(labArticles.map((a) => a.slug)).not.toContain("no-driving-licence");
});
