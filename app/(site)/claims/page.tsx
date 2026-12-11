import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, CircleAlert, Phone, TriangleAlert } from "lucide-react";
import { ClaimGuides } from "@/components/claims/ClaimGuides";
import { buttonClass } from "@/components/ui/button";
import { PageHero } from "@/components/ui/PageHero";
import { claimsCopy } from "@/content/claims";

export const metadata: Metadata = {
  title: "ขั้นตอนเมื่อเกิดเหตุกับรถ",
  description: claimsCopy.intro.slice(0, 150),
  alternates: { canonical: "/claims" },
};

export default function ClaimsPage() {
  return (
    <div className="bg-canvas pb-16">
      <PageHero id="claims-title" narrow title={claimsCopy.title} body={claimsCopy.intro}>
        <p className="mt-5 flex items-start gap-2 rounded-2xl bg-warning-50 p-4 text-sm text-warning-700">
          <TriangleAlert aria-hidden className="mt-0.5 h-4 w-4 shrink-0" />
          ฉบับร่าง อยู่ระหว่างตรวจสอบ ขั้นตอนจริงเป็นไปตามเงื่อนไขกรมธรรม์และบริษัทประกันของคุณ
        </p>
      </PageHero>
      <div className="container-page max-w-4xl">
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="card flex gap-3 rounded-xl2 p-5">
            <CircleAlert aria-hidden className="h-7 w-7 shrink-0 text-danger-600" strokeWidth={1.5} />
            <div>
              <p className="text-[15px] leading-relaxed text-navy-700">{claimsCopy.emergencyNote}</p>
              {/* UNL#78: emergency numbers first, as tap-to-call. */}
              <div className="mt-4 flex flex-wrap gap-2">
                <a href="tel:1669" className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-danger-600 bg-white px-5 text-[15px] font-semibold text-danger-600 transition-colors hover:bg-danger-50">
                  <Phone aria-hidden className="h-4 w-4" />
                  โทร 1669
                </a>
                <a href="tel:191" className="inline-flex h-11 items-center justify-center gap-2 whitespace-nowrap rounded-xl border border-danger-600 bg-white px-5 text-[15px] font-semibold text-danger-600 transition-colors hover:bg-danger-50">
                  <Phone aria-hidden className="h-4 w-4" />
                  โทร 191
                </a>
              </div>
            </div>
          </div>
          <div className="card flex gap-3 rounded-xl2 p-5">
            <Phone aria-hidden className="h-7 w-7 shrink-0 text-brand-600" strokeWidth={1.5} />
            <p className="text-[15px] leading-relaxed text-navy-700">{claimsCopy.whoToCall}</p>
          </div>
        </div>

        <ClaimGuides guides={claimsCopy.guides} />

        <section aria-labelledby="claims-faq" className="mt-10">
          <h2 id="claims-faq" className="h-section">คำถามเรื่องเคลม</h2>
          <div className="mt-4 space-y-3">
            {claimsCopy.faq.map((f) => (
              <details key={f.question} className="group card overflow-hidden rounded-2xl">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-semibold [&::-webkit-details-marker]:hidden">
                  {f.question}
                  <ChevronDown aria-hidden className="h-5 w-5 shrink-0 text-navy-400 transition-transform group-open:rotate-180" />
                </summary>
                <p className="px-5 pb-5 leading-relaxed text-navy-600">{f.answer}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-10 flex flex-col items-start gap-4 rounded-xl2 border border-brand-100 bg-gradient-to-r from-brand-50 to-wash p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <p className="font-display text-lg font-semibold text-navy-900">อยากรู้ว่าแผนไหนคุ้มครองเหตุการณ์แบบนี้ บอกรถและเหตุการณ์ให้เราช่วยตรวจ</p>
          <Link href="/advisor" className={buttonClass("primary", "md", "shrink-0 rounded-xl px-6")}>คุยกับที่ปรึกษา</Link>
        </div>
      </div>
    </div>
  );
}
