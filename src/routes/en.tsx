import { createFileRoute, Link } from "@tanstack/react-router";
import { ServiceLinks } from "@/components/ServicePage";
import { WorkGrid } from "@/components/WorkPage";
import { PageHero } from "@/components/PageHero";
import { ProfileFacts } from "@/components/ProfileFacts";
import { EMAIL, PHONE, SHOWREEL_ID } from "@/lib/profile";
import { jsonLd, pageHead, personSchema, profilePageSchema, showreelSchema, websiteSchema } from "@/lib/seo";
import { loadForSsr } from "@/lib/ssr-content";
import { useContent } from "@/lib/use-settings";
import { workBySlug } from "@/lib/work-details";

type Service = { id: string; title: string; title_en: string | null; description_en: string | null };

const SELECTED_WORK = [
  "men-can-un-women",
  "rajaa-usaid",
  "minecraft-education-documentary",
  "ezwitti",
  "bakeer",
  "loccitane-dubai",
  "astrolabe-matcha-campaign",
  "em-sherif-cafe-amman",
].flatMap((slug) => workBySlug(slug)?.details ?? []);

export const Route = createFileRoute("/en")({
  loader: async () => ({ services: await loadForSsr<Service>("services") }),
  head: () => ({
    ...pageHead({
      path: "/en",
      lang: "en",
      title: "Ahmad Haddad | Cinematographer & Director in Irbid, Jordan",
      description:
        "Ahmad Haddad is a director of photography, director and cinematographer based in Irbid, Jordan. Short films, documentaries, commercials and photography in Jordan and abroad.",
    }),
    scripts: [jsonLd(personSchema("en"), websiteSchema, profilePageSchema("/en", "en"), showreelSchema)],
  }),
  component: EnglishPage,
});

function EnglishPage() {
  const { services: ssrServices } = Route.useLoaderData();
  const { rows: services } = useContent<Service>("services", { publishedOnly: true, initial: ssrServices });

  return (
    <>
      <PageHero
        dir="ltr"
        title={
          <>
            Ahmad Haddad{" "}
            <span className="mt-3 block text-[0.55em] leading-tight">Cinematographer &amp; Director</span>
          </>
        }
        subtitle="Director of photography based in Irbid, Jordan. Short films, documentaries, commercials and photography."
      />
      <div dir="ltr" className="mx-auto max-w-6xl space-y-20 px-6 py-16">
        <ProfileFacts lang="en" />

        <section>
          <h2 className="text-3xl font-bold text-cream">Selected work</h2>
          <WorkGrid works={SELECTED_WORK} lang="en" />
          <a
            href={`https://www.youtube.com/watch?v=${SHOWREEL_ID}`}
            target="_blank"
            rel="noreferrer"
            className="elastic-press mt-6 inline-flex rounded-full bg-[var(--cinema)] px-6 py-3 text-sm font-bold text-[var(--cream)]"
          >
            Watch the showreel
          </a>
        </section>

        {services.length > 0 && (
          <section>
            <h2 className="text-3xl font-bold text-cream">Services</h2>
            <dl className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {services.map((s) => (
                <div key={s.id}>
                  <dt className="text-lg text-cream">{s.title_en || s.title}</dt>
                  {s.description_en && <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{s.description_en}</dd>}
                </div>
              ))}
            </dl>
          </section>
        )}

        <section>
          <h2 className="mb-6 text-3xl font-bold text-cream">Work with me</h2>
          <ServiceLinks lang="en" />
          <Link to="/en/cv" className="mt-5 inline-block text-cream underline decoration-cinema underline-offset-4">
            Read my CV
          </Link>
        </section>

        <section>
          <h2 className="text-3xl font-bold text-cream">Contact</h2>
          <p className="mt-4 leading-loose text-muted-foreground">
            Irbid, Jordan
            <br />
            <a href={`mailto:${EMAIL}`} className="hover:text-cream">{EMAIL}</a>
            <br />
            <a href={`tel:${PHONE.replace(/\s+/g, "")}`} className="hover:text-cream">{PHONE}</a>
          </p>
        </section>
      </div>
    </>
  );
}
