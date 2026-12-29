import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import * as Icons from "lucide-react";
import { Film, ExternalLink } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { useContent } from "@/lib/use-settings";
import { jsonLd, pageHead, personSchema, serviceSchema } from "@/lib/seo";
import { loadForSsr } from "@/lib/ssr-content";
import { ServiceLinks } from "@/components/ServicePage";

export const Route = createFileRoute("/services")({
  loader: async () => ({ services: await loadForSsr<Service>("services") }),
  head: ({ loaderData }) => ({
    ...pageHead({
      path: "/services",
      title: "خدمات التصوير السينمائي والإعلانات في الأردن | أحمد حدّاد",
      description:
        "تصوير وإخراج أفلام قصيرة ووثائقيات وإعلانات سينمائية، وتصوير فوتوغرافي، مع أحمد حدّاد، مدير تصوير ومخرج من إربد، الأردن.",
    }),
    scripts: loaderData?.services?.length ? [jsonLd(personSchema("ar"), ...loaderData.services.map(serviceSchema))] : [],
  }),
  component: ServicesPage,
});

type Service = {
  id: string; title: string; title_en: string | null;
  description: string | null; description_en: string | null; icon: string;
};

function ServicesPage() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const { rows } = useContent<Service>("services", { publishedOnly: true, initial: Route.useLoaderData().services });

  return (
    <>
      <PageHero title={t("services.title")} subtitle={t("services.subtitle")} />

      <div dir="rtl" className="mx-auto max-w-7xl px-6 py-20">
        {rows.length > 0 && (
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {rows.map((s, i) => {
              const Icon = (Icons as any)[s.icon] || Film;
              const title = isAr ? s.title : (s.title_en || s.title);
              const desc = isAr ? s.description : (s.description_en || s.description);
              return (
                <motion.div
                  key={s.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.5, delay: i * 0.05 }}
                  className="elastic-press-soft group relative overflow-hidden rounded-sm border border-cream/10 bg-[var(--surface)] p-7 transition-all hover:border-cinema/60"
                >
                  <div className="grid size-12 place-items-center rounded-sm bg-cinema/15 text-cinema transition-colors group-hover:bg-cinema group-hover:text-cream">
                    <Icon className="size-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="mt-5 font-title text-xl text-cream">{title}</h3>
                  {desc && <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{desc}</p>}
                  <span className="absolute -left-3 -bottom-4 font-display text-7xl font-bold text-cinema/10">
                    0{i + 1}
                  </span>
                </motion.div>
              );
            })}
          </div>
        )}

        <section dir={isAr ? "rtl" : "ltr"} className="mt-16 text-start">
          <h2 className="mb-5 font-title text-xl text-cream">{isAr ? "بالتفصيل" : "In detail"}</h2>
          <ServiceLinks lang={isAr ? "ar" : "en"} />
        </section>

        <section className="mt-20 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          <a
            href="https://haddad-rate-card.lovable.app/"
            target="_blank"
            rel="noreferrer"
            className="elastic-press-soft group relative block overflow-hidden rounded-sm bg-[var(--cinema)] p-10"
          >
            <div className="grain-layer" />
            <div className="relative z-[2] text-[var(--cream)]">
              <span className="text-[12px] font-bold uppercase tracking-[0.3em] opacity-90">{isAr ? "الأسعار" : "Rate Card"}</span>
              <h3 className="mt-3 font-title text-2xl">{t("services.rate_card_title")}</h3>
              <p className="mt-3 text-sm opacity-90">{t("services.rate_card_sub")}</p>
              <span className="mt-6 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em]">
                {t("services.rate_card_cta")} <ExternalLink className="size-3.5" />
              </span>
            </div>
          </a>
          <a
            href="https://faiihouse.lovable.app/"
            target="_blank"
            rel="noreferrer"
            className="elastic-press-soft group block rounded-sm border border-cream/10 bg-[var(--surface)] p-10 transition-all hover:border-cinema/60"
          >
            <span className="eyebrow">{isAr ? "الشركة" : "Studio"}</span>
            <h3 className="mt-3 font-title text-2xl text-cream">{t("services.company_title")}</h3>
            <p className="mt-3 text-sm text-muted-foreground">{t("services.company_sub")}</p>
            <span className="mt-6 inline-flex items-center gap-2 cue-link text-xs font-bold uppercase tracking-[0.2em]">
              {t("services.company_cta")} <ExternalLink className="size-3.5" />
            </span>
          </a>
          <a
            href="https://haddad-rate-card.lovable.app/equipment"
            target="_blank"
            rel="noreferrer"
            className="elastic-press-soft group relative block overflow-hidden rounded-sm border border-cream/10 bg-[var(--surface)] p-10 transition-all hover:border-cinema/60"
          >
            <div className="grain-layer" />
            <div className="relative z-[2]">
              <span className="eyebrow">{isAr ? "عدة التصوير" : "Gear"}</span>
              <h3 className="mt-3 font-title text-2xl text-cream">{t("services.equipment_title")}</h3>
              <p className="mt-3 text-sm text-muted-foreground">{t("services.equipment_sub")}</p>
              <span className="mt-6 inline-flex items-center gap-2 cue-link text-xs font-bold uppercase tracking-[0.2em]">
                {t("services.equipment_cta")} <ExternalLink className="size-3.5" />
              </span>
            </div>
          </a>
        </section>
      </div>
    </>
  );
}
