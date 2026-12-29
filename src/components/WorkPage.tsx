import { Link } from "@tanstack/react-router";
import { WorkView } from "@/components/WorkView";
import { WORK_DETAILS, workBySlug, type WorkDetails } from "@/lib/work-details";
import { absoluteUrl, breadcrumbSchema, jsonLd, pageHead, workVideoSchema } from "@/lib/seo";
import { videoThumb } from "@/lib/video-thumb";
import type { ProfileLang } from "@/lib/profile";

const NAME = { ar: "أحمد حدّاد", en: "Ahmad Haddad" };

export function workHead(slug: string, lang: ProfileLang) {
  const found = workBySlug(slug);
  if (!found) return {};
  const { details } = found;
  const { title, text } = details[lang];
  const prefix = lang === "ar" ? "" : "/en";
  const main = details.videos[0];
  return {
    ...pageHead({
      path: `${prefix}/work/${slug}`,
      lang,
      title: `${title} | ${NAME[lang]}`,
      description: text.join(" "),
      alternates: { ar: `/work/${slug}`, en: `/en/work/${slug}` },
      // Facebook covers have no lasting public address, so those works share the site's image.
      image: main.facebook ? undefined : `https://i.ytimg.com/vi/${main.id}/hqdefault.jpg`,
    }),
    scripts: [
      jsonLd(
        ...details.videos
          .filter((v) => !v.facebook)
          .map((v) => workVideoSchema(v, details, lang, absoluteUrl(videoThumb(v.id) ?? ""))),
        breadcrumbSchema([
          { name: lang === "ar" ? "الأعمال" : "Work", path: lang === "ar" ? "/work" : "/en" },
          { name: title, path: `${prefix}/work/${slug}` },
        ]),
      ),
    ],
  };
}

/** Works of the same kind first, then the rest, starting after this one so every work gets linked. */
function related(id: string, details: WorkDetails) {
  const all = Object.entries(WORK_DETAILS);
  const at = all.findIndex(([k]) => k === id);
  const others = [...all.slice(at + 1), ...all.slice(0, at)].map(([, d]) => d);
  return [
    ...others.filter((d) => d.kind === details.kind),
    ...others.filter((d) => d.kind !== details.kind),
  ].slice(0, 4);
}

/** A work's own page, for visitors who arrive from search or a shared link. */
export function WorkPage({ slug, lang }: { slug: string; lang: ProfileLang }) {
  const found = workBySlug(slug);
  if (!found) return null;
  const isAr = lang === "ar";
  return (
    <div dir={isAr ? "rtl" : "ltr"} className="mx-auto max-w-5xl px-5 py-10 text-start md:py-14">
      <Link to="/work" className="mb-6 inline-block text-sm text-muted-foreground hover:text-cream">
        {isAr ? "→ كل الأعمال" : "← All work"}
      </Link>
      <WorkView key={slug} id={found.id} details={found.details} isAr={isAr} heading="h1" />

      <section className="mt-14 flex flex-wrap items-center justify-between gap-4 rounded-sm bg-[var(--cinema)] p-6 text-[var(--cream)] md:p-8">
        <p className="font-title text-xl">
          {isAr ? "عندك مشروع يشبهه؟" : "Have a project like this?"}
        </p>
        <Link
          to="/contact"
          className="elastic-press rounded-full bg-[var(--cream)] px-6 py-3 text-sm font-bold text-[var(--ink)]"
        >
          {isAr ? "تواصل معي" : "Get in touch"}
        </Link>
      </section>

      <section className="mt-14">
        <h2 className="font-title text-xl text-cream">{isAr ? "أعمال أخرى" : "More work"}</h2>
        <WorkGrid works={related(found.id, found.details)} lang={lang} />
      </section>
    </div>
  );
}

export function WorkGrid({ works, lang }: { works: WorkDetails[]; lang: ProfileLang }) {
  return (
    <ul className="mt-5 grid grid-cols-2 gap-4 md:grid-cols-4">
      {works.map((d) => (
        <li key={d.slug}>
          <Link
            to={lang === "ar" ? "/work/$slug" : "/en/work/$slug"}
            params={{ slug: d.slug }}
            className="elastic-press-soft group block"
          >
            <span className="block aspect-video overflow-hidden rounded-sm bg-[var(--surface)]">
              <img
                src={videoThumb(d.videos[0].id)}
                alt=""
                loading="lazy"
                className="size-full object-cover grayscale transition-all duration-500 group-hover:grayscale-0"
              />
            </span>
            <span className="mt-2 block text-sm leading-snug text-cream">{d[lang].title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
