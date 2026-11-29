"use client";

import { useEffect, useState } from "react";
import { FileText } from "lucide-react";
import { cx } from "@/lib/cx";
import type { ClaimGuide } from "@/content/claims";


/**
 * One claim scenario at a time (UNL#59): the chips switch the panel and set the URL hash, so
 * /claims#<id> still opens that scenario directly. Every panel stays in the HTML (hidden), so
 * search engines and in-page find still see all steps.
 */
export function ClaimGuides({ guides }: { guides: readonly ClaimGuide[] }) {
  const [active, setActive] = useState<string | undefined>(guides[0]?.id);

  useEffect(() => {
    const fromHash = () => {
      const id = decodeURIComponent(window.location.hash.slice(1));
      if (guides.some((g) => g.id === id)) setActive(id);
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [guides]);

  return (
    <>
      <nav aria-label="เลือกเหตุการณ์" className="mt-8 flex flex-wrap gap-2">
        {guides.map((g) => {
          const on = g.id === active;
          return (
            <a
              key={g.id}
              href={`#${g.id}`}
              aria-current={on ? "true" : undefined}
              onClick={() => setActive(g.id)}
              className={cx(
                "inline-flex min-h-[44px] items-center rounded-full border px-4 text-[15px] font-medium transition-colors",
                on ? "border-brand-600 bg-brand-600 text-white" : "border-navy-100 bg-white text-navy-700 hover:border-brand-300 hover:text-brand-700",
              )}
            >
              {g.title}
            </a>
          );
        })}
      </nav>

      <div className="mt-6">
        {guides.map((g) => (
          <section
            key={g.id}
            id={g.id}
            hidden={g.id !== active}
            aria-labelledby={`h-${g.id}`}
            className="card scroll-mt-28 rounded-xl2 p-5 sm:p-7"
          >
            <h2 id={`h-${g.id}`} className="text-[26px] font-bold leading-tight text-navy-900">{g.title}</h2>
            <p className="mt-1 text-navy-500">{g.summary}</p>
            <ol className="mt-6 space-y-5">
              {g.steps.map((s, i) => (
                <li key={s.title} className="flex gap-3.5">
                  <span className="tabular inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-600 text-[15px] font-bold text-white">{i + 1}</span>
                  <div>
                    <p className="font-semibold text-navy-900">{s.title}</p>
                    <p className="mt-0.5 leading-relaxed text-navy-600">{s.body}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-wash p-5">
                <p className="flex items-center gap-1.5 text-[15px] font-semibold text-navy-800">
                  <FileText aria-hidden className="h-4 w-4 text-brand-600" /> เอกสารที่ควรเตรียม
                </p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] text-navy-700">
                  {g.documents.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
              <div className="rounded-2xl bg-danger-50 p-5">
                <p className="text-[15px] font-semibold text-danger-600">สิ่งที่ไม่ควรทำ</p>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-[15px] text-navy-700">
                  {g.dontDo.map((d) => <li key={d}>{d}</li>)}
                </ul>
              </div>
            </div>
          </section>
        ))}
      </div>
    </>
  );
}
