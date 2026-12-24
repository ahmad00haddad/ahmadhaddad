import { Award } from "lucide-react";
import { PROFILE, type ProfileLang } from "@/lib/profile";

/** Short third-person bio and awards list. */
export function ProfileFacts({ lang }: { lang: ProfileLang }) {
  const p = PROFILE[lang];
  return (
    <section
      dir={lang === "ar" ? "rtl" : "ltr"}
      className="grid gap-10 rounded-sm border border-cream/10 bg-[var(--surface)] p-6 text-start md:grid-cols-2 md:p-10"
    >
      <div>
        <span className="text-xs font-bold text-cinema">{p.role}</span>
        <h2 className="mt-2 font-arabic text-2xl text-cream md:text-3xl">{p.heading}</h2>
        {p.bio.map((text) => (
          <p key={text} className="mt-4 text-[15px] leading-loose text-muted-foreground">
            {text}
          </p>
        ))}
      </div>
      <div>
        <h2 className="font-arabic text-2xl text-cream md:text-3xl">{p.awardsTitle}</h2>
        <ul className="mt-4 space-y-3">
          {p.awards.map((text) => (
            <li key={text} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
              <Award className="mt-1 size-4 shrink-0 text-cinema" aria-hidden />
              <span>{text}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
