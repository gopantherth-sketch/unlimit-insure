"use client";

import { useRouter } from "next/navigation";
import { ArrowRight, Bike, Car, CircleCheck, HeartPulse, Plane, Zap } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { VehicleSelector, draftToSelection, emptyDraft, type VehicleDraft } from "@/components/insurance/VehicleSelector";
import { buttonClass } from "@/components/ui/button";
import { SHOW_PROTOTYPE_EXTRAS } from "@/lib/features";
import { vehicleForm } from "@/content/vehicle-form";
import { cleanCar, withJourney } from "@/lib/params";
import type { VehicleCatalog } from "@/lib/types";
import { cx } from "@/lib/cx";

type Tab = "motor" | "ev" | "motorbike" | "travel" | "health";

// Motor and EV are live. The other tabs mirror the mockup but are not offered yet.
const tabs: { id: Tab; label: string; icon: typeof Car; disabled?: boolean }[] = [
  { id: "motor", label: "ประกันรถยนต์", icon: Car },
  { id: "ev", label: "ประกันรถ EV", icon: Zap },
  { id: "motorbike", label: "ประกันมอเตอร์ไซค์", icon: Bike, disabled: true },
  { id: "travel", label: "ประกันการเดินทาง", icon: Plane, disabled: true },
  { id: "health", label: "ประกันสุขภาพ", icon: HeartPulse, disabled: true },
];

export function QuickQuote({ ctaLabel, catalog }: { ctaLabel: string; catalog: VehicleCatalog }) {
  const router = useRouter();
  const [tab, setTab] = useState<Tab>("motor");
  const [draft, setDraft] = useState<VehicleDraft>(emptyDraft);
  const [error, setError] = useState(false);

  const switchTab = (next: Tab) => {
    setTab(next);
    setDraft(emptyDraft);
    setError(false);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const vehicle = draftToSelection(draft);
    const car = cleanCar(draft.typed);
    if (!vehicle && !car) {
      setError(true);
      return;
    }
    router.push(withJourney("/advisor", { vehicle, trim: draft.trim, car, from: "home" }));
  };

  // UNL#94: the "can't find your car" link takes along whatever is already chosen or typed.
  const chosen = [
    catalog.brands.find((b) => b.id === draft.brandId)?.name,
    catalog.models.find((m) => m.id === draft.modelId)?.name,
    draft.year,
    draft.trim?.trim(),
  ];
  const known = cleanCar(draft.typed ?? chosen.filter(Boolean).join(" "));
  const helpHref = known ? withJourney("/advisor", { car: known, from: "home" }) : "/advisor";

  return (
    <div className="overflow-hidden rounded-[20px] border border-navy-100 bg-white shadow-float">
      <div role="tablist" aria-label="ประเภทประกัน" className="flex gap-1 overflow-x-auto bg-navy-50/70 px-2 pt-2 sm:px-4 sm:pt-3">
        {tabs.filter((t) => SHOW_PROTOTYPE_EXTRAS || !t.disabled).map((t) => {
          const Icon = t.icon;
          const active = tab === t.id;
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              aria-controls="quick-quote-panel"
              disabled={t.disabled}
              onClick={() => switchTab(t.id)}
              className={cx(
                "relative inline-flex shrink-0 items-center gap-2 rounded-t-xl px-4 py-3.5 text-[15px] transition-colors sm:px-6",
                active ? "bg-white font-semibold text-brand-700" : "text-navy-600 hover:text-navy-900",
                t.disabled && "cursor-not-allowed text-navy-400 hover:text-navy-400",
              )}
            >
              {active && <span aria-hidden className="absolute inset-x-0 top-0 h-1 rounded-t-xl bg-brand-600" />}
              <Icon aria-hidden className="h-5 w-5" strokeWidth={active ? 2 : 1.6} />
              {t.label}
              {t.disabled && <span className="rounded-full bg-white px-1.5 py-0.5 text-xs font-medium text-navy-500">เร็ว ๆ นี้</span>}
            </button>
          );
        })}
      </div>

      <div id="quick-quote-panel" role="tabpanel" aria-label={tab === "ev" ? "บอกรถ EV ของคุณ" : "บอกรถยนต์ของคุณ"}>
      <form onSubmit={submit} noValidate className="px-4 pb-5 pt-5 sm:px-7 sm:pb-6 sm:pt-6">
        {/* D9: align the button with the fields, not with the sub-model hint below them. 1.625rem = field label (20 px line + 6 px margin). */}
        <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:gap-6">
          <VehicleSelector
            catalog={catalog}
            value={draft}
            onChange={(d) => {
              setDraft(d);
              setError(false);
            }}
            evOnly={tab === "ev"}
            withIcons
            allowTyped
            className="flex-1 sm:gap-4"
          />
          <button type="submit" className={buttonClass("primary", "lg", "w-full rounded-xl text-[17px] lg:mt-[1.625rem] lg:h-12 lg:w-auto lg:min-w-[232px]")}>
            {ctaLabel}
            <ArrowRight aria-hidden className="h-5 w-5" />
          </button>
        </div>
        {error && (
          <p role="alert" className="mt-3 text-sm font-medium text-danger-600">
            {draft.typed === undefined ? "กรุณาเลือกยี่ห้อ รุ่น และปีรถให้ครบ" : vehicleForm.typed.error}
          </p>
        )}
        <div className="mt-4 flex flex-col gap-2 text-sm sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-center gap-2 text-navy-600">
            <CircleCheck aria-hidden className="h-[18px] w-[18px] text-brand-600" />
            ฟรี ไม่ผูกมัด
          </p>
          <Link href={helpHref} className="link-arrow">
            ไม่เจอรุ่นรถของคุณ? ให้ที่ปรึกษาช่วยหา
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
      </form>
      </div>
    </div>
  );
}
