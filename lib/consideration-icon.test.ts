import { describe, expect, it } from "vitest";
import { ShieldCheck } from "lucide-react";
import { modelPages } from "@/content/models";
import { considerationIcon } from "./consideration-icon";

describe("car-model consideration icons (UNL#59)", () => {
  it.each(modelPages.map((p) => [p.modelId, p.considerations.map((c) => c.title)] as const))(
    "%s: one icon per card, none repeated, no fallback",
    (_id, titles) => {
      const icons = titles.map(considerationIcon);
      expect(icons).not.toContain(ShieldCheck);
      expect(new Set(icons).size).toBe(icons.length);
    },
  );
});
