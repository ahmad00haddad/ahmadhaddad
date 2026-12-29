import { Link } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { WorkGrid } from "@/components/WorkPage";
import { SERVICE_PAGES, serviceBySlug } from "@/lib/service-pages";
import { workBySlug } from "@/lib/work-details";
import { jsonLd, pageHead, personSchema, serviceSchema } from "@/lib/seo";
import type { ProfileLang } from "@/lib/profile";

export function serviceHead(slug: string, lang: ProfileLang) {
  const page = serviceBySlug(slug);
  if (!page) return {};
  const text = page[lang];
  return {
    ...pageHead({
      path: `${lang === "ar" ? "" : "/en"}/services/${slug}`,
      lang,
      title: text.metaTitle,
      description: text.description,
      alternates: { ar: `/services/${slug}`, en: `/en/services/${slug}` },
    }),
    scripts: [
      jsonLd(
        personSchema(lang),
        serviceSchema({ title: text.title, description: text.description }),
      ),
    ],
  };
}

export function ServicePage({ slug, lang }: { slug: string; lang: ProfileLang }) {
  const page = serviceBySlug(slug);
  if (!page) return null;
  const isAr = lang === "ar";
  const text = page[lang];
  const works = page.works.flatMap((s) => workBySlug(s)?.details ?? []);
  const list = (title: string, items: string[]) => (
    <section className="rounded-sm border border-cream/10 bg-[var(--surface)] p-6 md:p-8">
      <h2 className="font-title text-xl text-cream">{title}</h2>
      <ul className="mt-4 space-y-3 text-sm leading-relaxed text-muted-foreground">
        {items.map((item) => (
          <li key={item} className="flex gap-3">
            <Check className="mt-1 size-4 shrink-0 text-cinema" aria-hidden />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );

  return (
    <>
      <PageHero dir={isAr ? "rtl" : "ltr"} title={text.title} />
      <div
        dir={isAr ? "rtl" : "ltr"}
        className="mx-auto max-w-5xl space-y-12 px-5 py-14 text-start"
      >
        <div className="max-w-2xl space-y-4 text-[17px] leading-loose text-cream/90">
          {text.intro.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          {list(text.includesTitle, text.includes)}
          {list(text.factsTitle, text.facts)}
        </div>
        <section>
          <h2 className="font-title text-xl text-cream">{isAr ? "من أعمالي" : "Selected work"}</h2>
          <WorkGrid works={works} lang={lang} />
        </section>
        <div className="flex flex-wrap items-center gap-5">
          <Link
            to="/contact"
            className="elastic-press rounded-full bg-[var(--cinema)] px-7 py-3.5 text-sm font-bold text-[var(--cream)]"
          >
            {text.cta}
          </Link>
          <Link
            to={isAr ? "/cv" : "/en/cv"}
            className="text-sm text-cream underline decoration-cinema underline-offset-4"
          >
            {isAr ? "السيرة الذاتية" : "Read my CV"}
          </Link>
        </div>
        <ServiceLinks lang={lang} except={slug} />
      </div>
    </>
  );
}

/** Links to the service pages; `except` leaves out the page being read. */
export function ServiceLinks({ lang, except }: { lang: ProfileLang; except?: string }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {SERVICE_PAGES.filter((p) => p.slug !== except).map((p) => (
        <li key={p.slug}>
          <Link
            to={lang === "ar" ? "/services/$slug" : "/en/services/$slug"}
            params={{ slug: p.slug }}
            className="elastic-press inline-flex min-h-11 items-center rounded-full border border-cream/20 px-5 text-sm text-cream hover:border-cinema hover:bg-cinema"
          >
            {p[lang].title}
          </Link>
        </li>
      ))}
    </ul>
  );
}
