import { JsonLd } from "@/components/seo/JsonLd";
import { articleLd, breadcrumbLd } from "@/lib/structured-data";
import { Photo } from "@/components/brand/Photo";
import { thaiDate } from "@/lib/thai";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Clock } from "lucide-react";
import { ExplainButton } from "@/components/insurance/ExplainButton";
import { LabTool } from "@/components/lab/LabTool";
import { TrackView } from "@/components/TrackView";
import { buttonClass } from "@/components/ui/button";
import { PageHero } from "@/components/ui/PageHero";
import { glossary } from "@/content/glossary";
import { labArticles } from "@/content/lab";
import { LAB_SHARE_SIZE, labPhotoSlot, labShareImage } from "@/lib/lab-photos";

type Params = Promise<{ slug: string }>;

// Prebuilt while CATALOG_FROM_CODE is on (lib/features.ts).
export function generateStaticParams() {
  return labArticles.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { slug } = await params;
  const a = labArticles.find((x) => x.slug === slug);
  if (!a) return { title: "ไม่พบบทความ" };
  const path = `/lab/${a.slug}`;
  // Own link preview per article (UNL#53). Setting openGraph here replaces the layout's whole
  // object, so siteName and locale are repeated; no photo → the site-wide og-image.jpg.
  const image = labShareImage(a.slug) ?? "/og-image.jpg";
  return {
    title: a.title,
    description: a.summary,
    alternates: { canonical: path },
    openGraph: {
      type: "article",
      siteName: "Unlimit Insure",
      locale: "th_TH",
      url: path,
      title: a.title,
      description: a.summary,
      images: [{ url: image, ...LAB_SHARE_SIZE, alt: a.title }],
    },
    twitter: { card: "summary_large_image", title: a.title, description: a.summary, images: [image] },
  };
}

export default async function LabArticlePage({ params }: { params: Params }) {
  const { slug } = await params;
  const article = labArticles.find((a) => a.slug === slug);
  if (!article) notFound();
  const path = `/lab/${article.slug}`;
  const photo = labPhotoSlot[article.slug];
  const related = article.related.map((s) => labArticles.find((a) => a.slug === s)).filter((a) => a !== undefined);

  return (
    <article aria-labelledby="article-title" className="bg-canvas pb-16">
      <TrackView name="lab_viewed" dim={article.slug} />
      <JsonLd data={breadcrumbLd([{ name: "Insurance Lab", path: "/lab" }, { name: article.title, path }])} />
      <JsonLd
        data={articleLd({ title: article.title, summary: article.summary, path, image: labShareImage(article.slug) ?? "/og-image.jpg", published: article.published })}
      />
      <PageHero
        id="article-title"
        narrow
        before={
          <Link href="/lab" className="link-arrow min-h-[44px]">
            <ArrowLeft aria-hidden className="h-4 w-4" />
            Insurance Lab
          </Link>
        }

        title={article.title}
        body={article.summary}
      >
        <p className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-navy-400">
          <time dateTime={article.published}>เผยแพร่ {thaiDate(article.published)}</time>
          <span className="inline-flex items-center gap-1.5">
            <Clock aria-hidden className="h-4 w-4" />
            อ่าน {article.readMinutes} นาที
          </span>
        </p>
      </PageHero>
      <div className="container-page max-w-4xl">
        {photo && (
          <div className="relative mb-10 aspect-[3/2] overflow-hidden rounded-xl2 bg-wash shadow-card sm:aspect-[2/1]">
            <Photo slot={photo} alt="" priority sizes="(min-width: 960px) 896px, 100vw" />
          </div>
        )}
        <div>
          <LabTool tool={article.tool} />
        </div>

        <div className="mt-10 space-y-8">
          {article.sections.map((s) => (
            <section key={s.heading}>
              <h2 className="text-[22px] font-bold leading-snug text-navy-900 sm:text-[26px]">{s.heading}</h2>
              {s.body.map((p) => (
                <p key={p} className="mt-3 text-[17px] leading-[1.85] text-navy-700">
                  {p}
                </p>
              ))}
              {s.bullets && (
                <ul className="mt-3 list-disc space-y-1.5 pl-6 text-[17px] leading-relaxed text-navy-700 marker:text-brand-500">
                  {s.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        {article.relatedTerms.length > 0 && (
          <section aria-labelledby="terms" className="mt-10">
            <h2 id="terms" className="text-lg font-bold text-navy-900">
              คำที่เกี่ยวข้อง
            </h2>
            <ul className="mt-3 flex flex-wrap gap-2">
              {article.relatedTerms.map((t) => (
                <li key={t} className="inline-flex items-center gap-1 rounded-full bg-white py-1 pl-3.5 pr-1 text-sm font-medium text-navy-700 shadow-card">
                  {glossary[t].term}
                  <ExplainButton term={t} />
                </li>
              ))}
            </ul>
          </section>
        )}

        {related.length > 0 && (
          <section aria-labelledby="related" className="mt-10">
            <h2 id="related" className="text-lg font-bold text-navy-900">
              อ่านต่อ
            </h2>
            <ul className="mt-3 grid gap-3 sm:grid-cols-3">
              {related.map((r) => (
                <li key={r.slug}>
                  <Link href={`/lab/${r.slug}`} className="card group flex h-full min-h-[44px] flex-col justify-between gap-3 p-4 transition-shadow hover:shadow-lift">
                    <span className="text-[15px] font-semibold leading-snug text-navy-900 group-hover:text-brand-700">{r.title}</span>
                    <span className="inline-flex items-center gap-1 text-[13px] text-navy-400">
                      <Clock aria-hidden className="h-3.5 w-3.5" />
                      อ่าน {r.readMinutes} นาที
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}

        <div className="mt-12 flex flex-col items-start gap-4 rounded-xl2 border border-brand-100 bg-gradient-to-r from-brand-50 to-wash p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
          <div>
            <p className="font-display text-xl font-semibold text-navy-900">ดูความต่างนี้กับรถของคุณเอง</p>
            <p className="mt-1 text-navy-600">บอกรถและสิ่งที่คุณอยากรู้ เราช่วยตรวจแผนที่เหมาะกับคุณทาง LINE</p>
          </div>
          <Link href="/advisor" className={buttonClass("primary", "md", "shrink-0 rounded-xl px-6")}>
            คุยกับที่ปรึกษา
            <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </article>
  );
}
