import { describe, expect, it } from "vitest";
import { labArticles } from "@/content/lab";
import { thaiDate } from "@/lib/thai";

// UNL#54/#55: every article has a real date and 2–3 links to other articles; the ordered list keeps them all.
describe("Lab articles", () => {
  const slugs = labArticles.map((a) => a.slug);

  it("lists every article once", () => {
    expect(new Set(slugs).size).toBe(slugs.length);
    expect(slugs.length).toBeGreaterThanOrEqual(10);
  });

  it.each(labArticles.map((a) => [a.slug, a] as const))("%s: date and related links", (_slug, a) => {
    expect(a.published).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(Number.isNaN(Date.parse(a.published))).toBe(false);
    expect(a.related.length).toBeGreaterThanOrEqual(2);
    expect(a.related.length).toBeLessThanOrEqual(3);
    expect(a.related).not.toContain(a.slug);
    for (const r of a.related) expect(slugs).toContain(r);
    expect(new Set(a.related).size).toBe(a.related.length);
  });

  it("formats Thai dates with the Buddhist year", () => {
    expect(thaiDate("2026-12-03")).toBe("3 ธ.ค. 2569");
    expect(thaiDate("2026-09-25")).toBe("25 ก.ย. 2569");
  });
});
