import { describe, expect, it } from "vitest";
import { labArticles } from "@/content/lab";

// UNL#72: the site never shows a "เผยแพร่" date that hasn't come yet.
// Date an article the day it ships (Bangkok time), not the day it was planned for.
const todayBangkok = new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10);

describe("Lab publish dates", () => {
  it.each(labArticles.map((a) => [a.slug, a.published]))("%s is not dated in the future", (_slug, published) => {
    expect(published <= todayBangkok).toBe(true);
  });
});
