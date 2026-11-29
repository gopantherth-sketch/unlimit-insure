"use client";

import { ClipboardList, MessageCircle } from "lucide-react";
import { useEffect, useId, useState } from "react";
import { CallButton, LineButton } from "@/components/contact/ContactButtons";
import { contact } from "@/content/contact";
import { vehicleForm } from "@/content/vehicle-form";
import { track } from "@/lib/analytics/track";
import { lineAddUrl } from "@/lib/contact";
import { readJourney } from "@/lib/journey";
import type { LeadContext } from "@/lib/leads";
import { qrSvg } from "@/lib/payment/qr";
import { priorityLabel, usageLabel } from "@/lib/priorities";

/** The customer's car as shown on /advisor. Year is null when the customer did not pick one. */
export interface AdvisorCar {
  name: string;
  ev: boolean;
  year: number | null;
  trim: string | null;
}

interface Props {
  context: Omit<LeadContext, "viewedPlanIds" | "comparedPlanIds">;
  car: AdvisorCar | null;
  /** Page the customer came from, for the LINE message. */
  fromText: string | null;
  planNames: Record<string, string>;
  /** The prebuilt placeholder on /advisor (row 42): no analytics, the real one counts the view. */
  quiet?: boolean;
}

/**
 * Advisor page while the back office is parked: no form, no stored lead. The customer's car and plans
 * go into a prefilled LINE message they can edit and send themselves. (The lead form is kept in
 * AdvisorHandoff.tsx for when the back office returns.)
 */
export function AdvisorContact({ context, car, fromText, planNames, quiet }: Props) {
  const id = useId();
  const planName = (pid: string) => planNames[pid] ?? pid;
  const [compared, setCompared] = useState<string[]>([]);

  useEffect(() => {
    setCompared(readJourney().comparedPlanIds);
    if (!quiet) track("advisor_viewed");
  }, [quiet]);

  const plans = (context.selectedPlanIds.length ? context.selectedPlanIds : compared).filter((id) => id in planNames);
  const message = contact.messages.quoteRequest({
    car: car?.name,
    ev: car?.ev,
    year: car?.year,
    trim: car?.trim,
    usage: context.usage ? usageLabel(context.usage) : undefined,
    priorities: context.priorities.map(priorityLabel),
    plans: plans.map(planName),
    from: fromText,
  });
  const vehicleText = car ? vehicleForm.withTrim([car.name, car.year].filter(Boolean).join(" "), car.trim) : null;

  const summary: { label: string; value: string }[] = [
    ...(vehicleText ? [{ label: "รถ", value: vehicleText }] : []),
    ...(context.usage ? [{ label: "การใช้งาน", value: usageLabel(context.usage) }] : []),
    ...(context.priorities.length ? [{ label: "สิ่งที่สำคัญ", value: context.priorities.map(priorityLabel).join(", ") }] : []),
    ...(plans.length ? [{ label: "แผนที่สนใจ", value: plans.map(planName).join(", ") }] : []),
  ];

  return (
    <div className="grid gap-6 lg:grid-cols-[1.35fr_1fr] lg:items-start lg:gap-8">
      <section aria-labelledby={`${id}-contact`} className="card rounded-xl2 border-white p-6 shadow-float sm:p-8">
        <span aria-hidden className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-line-50 text-line-600 ring-1 ring-line-100">
          <MessageCircle className="h-6 w-6" strokeWidth={1.75} />
        </span>
        <h2 id={`${id}-contact`} className="mt-4 text-xl font-bold text-navy-900">
          เลือกช่องทางที่สะดวก
        </h2>
        <p className="mt-1 text-[15px] leading-relaxed text-navy-600">
          ทักมาทาง LINE <span className="font-semibold text-navy-800">{contact.lineId}</span> หรือโทร{" "}
          <span className="tabular font-semibold text-navy-800">{contact.phoneDisplay}</span>
        </p>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <LineButton placement="advisor" message={message} label="ส่งข้อมูลทาง LINE" size="lg" className="w-full" />
          <CallButton placement="advisor" showNumber size="lg" className="w-full" />
        </div>
        <p className="mt-3 text-xs leading-relaxed text-navy-400">
          ปุ่ม LINE จะเปิดแชตพร้อมข้อความที่เตรียมไว้ให้ คุณแก้ไขได้ก่อนกดส่ง หน้านี้ไม่เก็บข้อมูลส่วนตัวของคุณ
        </p>
        {/* Desktop: scan with the phone instead of opening LINE on the computer. */}
        <a
          href={lineAddUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 hidden items-center gap-5 rounded-2xl border border-line-100 bg-line-50/60 p-4 transition-colors hover:border-line-200 lg:flex"
        >
          <span
            aria-hidden
            className="block shrink-0 rounded-xl bg-white p-1.5 shadow-card"
            dangerouslySetInnerHTML={{ __html: qrSvg(lineAddUrl, 104).replace('role="img"', 'aria-hidden="true"') }}
          />
          <span>
            <span className="block font-semibold text-navy-900">{contact.quoteBand.qrCaption}</span>
            <span className="mt-0.5 block text-sm text-navy-500">{contact.lineId}</span>
          </span>
        </a>
      </section>

      {summary.length > 0 && (
        <section aria-labelledby={`${id}-ctx`} className="rounded-xl2 border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-white p-6 shadow-card sm:p-7">
          <span aria-hidden className="inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-white text-brand-600 shadow-card">
            <ClipboardList className="h-6 w-6" strokeWidth={1.5} />
          </span>
          <h2 id={`${id}-ctx`} className="mt-4 text-xl font-bold text-navy-900">
            สิ่งที่คุณเลือกไว้
          </h2>
          <p className="mt-1 text-sm text-navy-500">ข้อความ LINE ใส่ข้อมูลเหล่านี้ไว้ให้แล้ว เรื่องอื่นบอกที่ปรึกษาในแชตได้</p>
          <dl className="mt-5 divide-y divide-navy-100 rounded-2xl border border-navy-100 bg-white px-4 text-[15px]">
            {summary.map((s) => (
              <div key={s.label} className="py-3">
                <dt className="text-xs font-medium text-navy-400">{s.label}</dt>
                <dd className="mt-0.5 font-medium text-navy-800">{s.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Nothing chosen yet: the right column explains what happens next instead of staying empty (UNL#59). */}
      {summary.length === 0 && (
        <section aria-labelledby={`${id}-next`} className="rounded-xl2 border border-brand-100 bg-gradient-to-br from-brand-50 via-white to-white p-6 shadow-card sm:p-7">
          <h2 id={`${id}-next`} className="text-xl font-bold text-navy-900">
            {contact.quoteBand.title}
          </h2>
          <ol className="mt-5 space-y-4">
            {contact.quoteBand.steps.map((s, i) => (
              <li key={s.title} className="flex gap-3.5">
                <span className="tabular inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[15px] font-bold text-white">{i + 1}</span>
                <div>
                  <p className="font-semibold text-navy-900">{s.title}</p>
                  <p className="mt-0.5 text-[15px] leading-relaxed text-navy-600">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      )}
    </div>
  );
}
