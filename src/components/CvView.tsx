import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Download } from "lucide-react";
import { CV } from "@/lib/cv";
import { EMAIL, PHONE, type ProfileLang } from "@/lib/profile";

const LABELS = {
  ar: {
    cv: "السيرة الذاتية",
    profile: "نبذة",
    experience: "الخبرة",
    films: "أبرز الأفلام (مدير تصوير) والجوائز",
    clients: "أبرز العملاء",
    repeat: "عملاء متكررون: ",
    skills: "المهارات",
    gear: "الكاميرات والأدوات",
    languages: "اللغات",
    education: "التعليم",
    contact: "التواصل",
    place: "إربد، الأردن",
    download: "تنزيل PDF",
  },
  en: {
    cv: "Curriculum Vitae",
    profile: "Profile",
    experience: "Experience",
    films: "Selected films (DOP) & awards",
    clients: "Selected clients",
    repeat: "Repeat clients: ",
    skills: "Skills",
    gear: "Cameras & tools",
    languages: "Languages",
    education: "Education",
    contact: "Contact",
    place: "Irbid, Jordan",
    download: "Download PDF",
  },
};

/** The CV as readable text: the same content in the About popup and on its own page. */
export function CvView({ lang, heading: Heading }: { lang: ProfileLang; heading: "h1" | "h2" }) {
  const cv = CV[lang];
  const l = LABELS[lang];
  const Sub = Heading === "h1" ? "h2" : "h3";
  const file = `Ahmad_Haddad_CV_${lang.toUpperCase()}.pdf`;

  const section = (title: string, children: ReactNode) => (
    <section>
      <Sub className="border-b border-cream/10 pb-2 font-title text-lg text-cream">{title}</Sub>
      <div className="mt-3 text-sm leading-relaxed text-muted-foreground">{children}</div>
    </section>
  );
  const entries = (list: typeof cv.experience) => (
    <ul className="space-y-4">
      {list.map((e) => (
        <li key={e.title}>
          <div className="flex flex-wrap items-baseline gap-x-3">
            {e.work ? (
              <Link
                to={lang === "ar" ? "/work/$slug" : "/en/work/$slug"}
                params={{ slug: e.work }}
                className="font-bold text-cream underline decoration-cinema underline-offset-4 hover:text-cream/80"
              >
                {e.title}
              </Link>
            ) : (
              <span className="font-bold text-cream">{e.title}</span>
            )}
            {e.when && <span className="text-xs">{e.when}</span>}
          </div>
          {e.text && <p className="mt-1">{e.text}</p>}
        </li>
      ))}
    </ul>
  );

  return (
    <div className="space-y-8">
      <header>
        <p className="eyebrow">{l.cv}</p>
        <Heading className="mt-2 font-title text-3xl text-cream md:text-4xl">{cv.name}</Heading>
        <p className="mt-2 text-cream">{cv.role}</p>
        <p className="mt-1 text-sm text-muted-foreground">{cv.available}</p>
        <a
          href={`/cv/${file}`}
          download={file}
          className="elastic-press mt-5 inline-flex min-h-11 items-center gap-2 rounded-full bg-[var(--cinema)] px-6 text-sm font-bold text-[var(--cream)]"
        >
          <Download className="size-4" /> {l.download}
        </a>
      </header>

      <dl className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {cv.numbers.map((n) => (
          <div
            key={n.label}
            className="flex flex-col-reverse rounded-sm border border-cream/10 p-4"
          >
            <dt className="text-xs text-muted-foreground">{n.label}</dt>
            <dd dir="ltr" className="font-title text-2xl text-cream rtl:text-right">
              {n.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="grid gap-8 md:grid-cols-[minmax(0,1.7fr)_minmax(0,1fr)]">
        <div className="space-y-8">
          {section(l.profile, cv.profile)}
          {section(l.experience, entries(cv.experience))}
          {section(
            l.films,
            <>
              {entries(cv.films)}
              {cv.mentions.map((m) => (
                <p key={m} className="mt-3">
                  {m}
                </p>
              ))}
            </>,
          )}
        </div>
        <div className="space-y-8">
          {section(
            l.clients,
            <>
              <p>{cv.clients}</p>
              <p className="mt-2">
                <span className="text-cream">{l.repeat}</span>
                {cv.repeatClients}
              </p>
            </>,
          )}
          {section(
            l.skills,
            <ul className="space-y-1">
              {cv.skills.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>,
          )}
          {section(l.gear, cv.gear)}
          {section(l.languages, cv.languages)}
          {section(l.education, cv.education)}
          {section(
            l.contact,
            <ul className="space-y-1">
              <li>{l.place}</li>
              <li>
                <a href={`tel:${PHONE.replace(/\s+/g, "")}`} dir="ltr" className="hover:text-cream">
                  {PHONE}
                </a>
              </li>
              <li>
                <a href={`mailto:${EMAIL}`} className="hover:text-cream">
                  {EMAIL}
                </a>
              </li>
            </ul>,
          )}
        </div>
      </div>
    </div>
  );
}

/** Full-page version, for visitors who arrive from search. */
export function CvPage({ lang }: { lang: ProfileLang }) {
  return (
    <div
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="mx-auto max-w-5xl px-5 py-10 text-start md:py-14"
    >
      <CvView lang={lang} heading="h1" />
    </div>
  );
}
