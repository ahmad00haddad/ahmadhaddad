import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { motion, useInView, animate, AnimatePresence, useReducedMotion } from "framer-motion";
import { useEffect, useState, useRef } from "react";
import { Download, ExternalLink, Loader2, FileText, Film } from "lucide-react";
import { PageHero } from "@/components/PageHero";
import { ElasticImage } from "@/components/ElasticImage";
import { lightImage } from "@/lib/light-image";
import { ProfileFacts } from "@/components/ProfileFacts";
import { jsonLd, pageHead, personSchema, profilePageSchema, websiteSchema } from "@/lib/seo";
import { useSettings } from "@/lib/use-settings";
import type { MouseEvent, ReactNode } from "react";
import { CvView } from "@/components/CvView";
import { Modal } from "@/components/Modal";
import { track } from "@/lib/track";

const TYPING_SPEED = 0.015; // seconds per character

function TypewriterText({ text, delay = 0 }: { text: string; delay?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const reduceMotion = useReducedMotion();
  const [displayedText, setDisplayedText] = useState("");
  const [isTyping, setIsTyping] = useState(false);

  useEffect(() => {
    if (!isInView || !text) return;
    if (reduceMotion) {
      setDisplayedText(text);
      setIsTyping(false);
      return;
    }
    setIsTyping(true);
    const duration = text.length * TYPING_SPEED;
    const controls = animate(0, text.length, {
      duration,
      delay,
      ease: "linear",
      onUpdate: (latest) => {
        setDisplayedText(text.substring(0, Math.floor(latest)));
      },
      onComplete: () => {
        setIsTyping(false);
      },
    });
    return controls.stop;
  }, [isInView, text, delay, reduceMotion]);

  return (
    <span ref={ref} className="relative block">
      <span className="opacity-0 pointer-events-none select-none" aria-hidden="true">{text}</span>
      <span className="absolute inset-0">
        {displayedText}
        {isTyping && <span className="animate-pulse inline-block w-1.5 h-[0.9em] bg-[var(--cinema)] align-middle ml-1" />}
      </span>
    </span>
  );
}

function TypewriterBlock({ paras, className = "" }: { paras: string[], className?: string }) {
  return (
    <div className={`space-y-4 ${className}`}>
      {paras.map((p, i) => {
        const prevLength = paras.slice(0, i).reduce((sum, t) => sum + t.length, 0);
        const delay = prevLength * TYPING_SPEED;
        return (
          <p key={i} className="whitespace-pre-line">
            <TypewriterText text={p} delay={delay} />
          </p>
        );
      })}
    </div>
  );
}

function ImgLoader() {
  return (
    <div className="grid size-full place-items-center bg-[var(--ink)]/40">
      <Loader2 className="size-5 animate-spin text-[var(--cream)]/60" />
    </div>
  );
}

function FilmFrame({
  src,
  loading,
  ratio = "aspect-square",
  className = "",
  plain = false,
}: {
  src?: string;
  loading?: boolean;
  ratio?: string;
  className?: string;
  plain?: boolean;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.4 });

  return (
    <div ref={ref} className={`relative ${ratio} overflow-hidden rounded-[2px] bg-[var(--ink)] ${className}`}>
      {!plain && (
        <>
          <div className="pointer-events-none absolute inset-x-0 top-0 z-[5] flex h-3 items-center justify-between gap-1 bg-[var(--ink)]/90 px-1.5">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className="h-1.5 w-2 rounded-[1px] bg-[var(--cream)]/80" />
            ))}
          </div>
          <div className="pointer-events-none absolute inset-x-0 bottom-0 z-[5] flex h-3 items-center justify-between gap-1 bg-[var(--ink)]/90 px-1.5">
            {Array.from({ length: 14 }).map((_, i) => (
              <span key={i} className="h-1.5 w-2 rounded-[1px] bg-[var(--cream)]/80" />
            ))}
          </div>
        </>
      )}
      {loading || !src ? (
        <ImgLoader />
      ) : (
        <>
          <motion.img
            src={lightImage(src)}
            alt=""
            className="size-full object-cover"
            loading="lazy"
            initial={{ filter: "brightness(0) contrast(1.5) saturate(0) sepia(0)" }}
            animate={{ 
              filter: isInView 
                ? (plain ? "brightness(1) contrast(1) saturate(1) sepia(0)" : "brightness(1) contrast(1.05) saturate(0.85) sepia(0.35)")
                : "brightness(0) contrast(1.5) saturate(0) sepia(0)"
            }}
            transition={{ duration: 4, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
          />
          {/* Chemical wash fade effect */}
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: isInView ? 0 : 1 }}
            transition={{ duration: 3, ease: "easeOut", delay: 0.2 }}
            className="pointer-events-none absolute inset-0 z-[4] bg-[var(--ink)] mix-blend-color"
          />
        </>
      )}
      <div className="grain-layer z-[6]" style={{ opacity: plain ? 0.25 : 0.45 }} />
      {!plain && (
        <div
          className="pointer-events-none absolute inset-0 z-[7]"
          style={{ boxShadow: "inset 0 0 80px 20px rgba(10,9,8,0.55)" }}
        />
      )}
    </div>
  );
}

function Chapter({
  num,
  label,
  title,
  paras,
  reverse,
  imageSlot,
}: {
  num: string;
  label: string;
  title: string;
  paras: string[];
  reverse?: boolean;
  imageSlot: ReactNode;
}) {
  return (
    <section className="grid items-center gap-10 md:grid-cols-2 md:gap-14">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          opacity: { duration: 0.25 },
          y: { type: "spring", stiffness: 110, damping: 19 },
        }}
        className={reverse ? "md:order-2" : ""}
      >
        <div className="flex items-baseline gap-3 text-cinema">
          <span className="font-display text-5xl italic md:text-6xl">{num}</span>
          <span className="eyebrow">{label}</span>
        </div>
        <h2 className="mt-3 font-arabic text-3xl leading-tight text-cream md:text-4xl">{title}</h2>
        <TypewriterBlock paras={paras} className="mt-5 text-[15px] leading-loose text-muted-foreground" />
        <div className="mt-6 flex items-center gap-2 text-cream/30">
          <span className="h-px w-12 bg-current" />
          <Film className="size-3.5" />
          <span className="h-px w-24 bg-current" />
        </div>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{
          opacity: { duration: 0.25 },
          scale: { type: "spring", stiffness: 140, damping: 20 },
        }}
        className={reverse ? "md:order-1" : ""}
      >
        {imageSlot}
      </motion.div>
    </section>
  );
}

export const Route = createFileRoute("/about")({
  head: () => ({
    ...pageHead({
      path: "/about",
      title: "من هو أحمد حدّاد؟ مدير تصوير ومخرج سينمائي أردني",
      description:
        "نبذة عن أحمد حدّاد، مدير تصوير ومخرج ومصور سينمائي من إربد، الأردن: مسيرته منذ 2014، جوائزه، ورؤيته في السينما.",
    }),
    scripts: [jsonLd(personSchema("ar"), websiteSchema, profilePageSchema("/about", "ar"))],
  }),
  component: AboutPage,
});

function AboutPage() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const { settings, loading: settingsLoading } = useSettings();
  const a = settings.about;
  const [cvMenuOpen, setCvMenuOpen] = useState(false);
  const [cvOpen, setCvOpen] = useState(false);

  const splitParas = (s?: string) => (s ? s.split(/\n\s*\n/).filter(Boolean) : []);

  const title1 = (isAr ? a.title_ar : a.title_en) || t("about.title");
  const paras1 = splitParas(isAr ? a.body_ar : a.body_en);
  const title2 = (isAr ? a.title2_ar : a.title2_en) || t("about.title2");
  const paras2 = splitParas(isAr ? a.body2_ar : a.body2_en);
  const title3 = (isAr ? a.title3_ar : a.title3_en) || "اكتشافي لعالم السينما";
  const paras3 = splitParas(isAr ? a.body3_ar : a.body3_en);
  const title4 = (isAr ? a.title4_ar : a.title4_en) || "رؤيتي وفلسفتي";
  const paras4 = splitParas(isAr ? a.body4_ar : a.body4_en);

  const img1 = a.image1_url;
  const img2 = a.image2_url;
  const img3 = a.image3_url;
  // Language-specific CVs shipped in /public/cv (replaces the old admin-uploaded cv_url / asset).
  // A plain click reads the CV here; "open in new tab" and search engines get its own page.
  const openCv = (e: MouseEvent) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey) return;
    e.preventDefault();
    setCvOpen(true);
    track("cv_open", { title: isAr ? "عربي" : "English" });
  };
  const cvTitle = (isAr ? a.cv_title_ar : a.cv_title_en) || t("about.cv_title");
  const cvSub = (isAr ? a.cv_sub_ar : a.cv_sub_en) || t("about.cv_sub");
  const studioName = a.studio_name || "Faii House";
  const studioUrl = a.studio_url || "https://faiihouse.lovable.app/";
  const studioDesc = (isAr ? a.studio_desc_ar : a.studio_desc_en) || "";

  return (
    <>
      <PageHero
        title={isAr ? "رحلتي خلف العدسة" : "My Journey Behind the Lens"}
        subtitle={isAr ? "أربعة فصول من الشغف، الدراسة، السينما والرؤية — من 2014 إلى اليوم." : "Four chapters of passion, study, cinema and vision — from 2014 to today."}
      />

      <div dir="rtl" className="relative bg-[var(--ink)]">
        {/* faint vertical film-strip rail decoration */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 right-2 hidden w-3 md:block"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, var(--cream) 0 6px, transparent 6px 18px)",
            opacity: 0.06,
          }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-y-0 left-2 hidden w-3 md:block"
          style={{
            backgroundImage:
              "repeating-linear-gradient(to bottom, var(--cream) 0 6px, transparent 6px 18px)",
            opacity: 0.06,
          }}
        />

        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24 space-y-24 md:space-y-32">
          <Chapter
            num="01"
            label={isAr ? "البداية" : "The Beginning"}
            title={title1}
            paras={paras1}
            imageSlot={<FilmFrame src={img1} loading={settingsLoading} ratio="aspect-[4/5]" />}
          />

          <Chapter
            num="02"
            label={isAr ? "الدراسة" : "Studies"}
            title={title2}
            paras={paras2}
            reverse
            imageSlot={<FilmFrame src={img2} loading={settingsLoading} ratio="aspect-[4/5]" plain />}
          />

          {/* Cinema — text-only chapter, no photo (image3 belongs to the team/studio block) */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-3xl text-center"
          >
            <div className="mb-3 flex items-center justify-center gap-3 text-cream/40">
              <span className="h-px w-12 bg-current" />
              <Film className="size-3.5" />
              <span className="h-px w-12 bg-current" />
            </div>
            <span className="text-[12px] font-bold uppercase tracking-[0.35em] text-cream/60">— 03 / {isAr ? "السينما" : "Cinema"}</span>
            <h2 className="mt-3 font-arabic text-3xl leading-tight text-cream md:text-4xl">{title3}</h2>
            <TypewriterBlock paras={paras3} className="mt-5 text-[15px] leading-loose text-muted-foreground text-center" />
          </motion.section>


          {/* Vision pull-quote, full width on cinema red */}
          <motion.section
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7 }}
            className="relative overflow-hidden rounded-sm bg-[var(--cinema)] px-6 py-14 md:px-14 md:py-20"
          >
            <div className="grain-layer" style={{ opacity: 0.5 }} />
            <div
              className="pointer-events-none absolute inset-0"
              style={{ boxShadow: "inset 0 0 120px 30px rgba(10,9,8,0.45)" }}
            />
            <div className="relative z-[2] mx-auto max-w-3xl text-center text-[var(--cream)]">
              <div className="mb-4 flex items-center justify-center gap-2 opacity-80">
                <span className="h-px w-10 bg-current" />
                <span className="font-display text-5xl italic">04</span>
                <span className="h-px w-10 bg-current" />
              </div>
              <span className="text-[12px] font-bold uppercase tracking-[0.4em] opacity-80">— {isAr ? "رؤيتي" : "Vision"}</span>
              <h2 className="mt-3 font-arabic text-3xl leading-tight md:text-5xl">{title4}</h2>
              <TypewriterBlock paras={paras4} className="mx-auto mt-6 max-w-2xl text-[15px] leading-loose opacity-95 md:text-base text-center" />
            </div>
          </motion.section>

          <ProfileFacts lang={isAr ? "ar" : "en"} />

          {/* CV — compact vintage card */}
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ opacity: { duration: 0.25 }, y: { type: "spring", stiffness: 110, damping: 19 } }}
            className="grid items-center gap-6 rounded-sm border border-cream/10 bg-[var(--surface)] p-6 md:grid-cols-[1fr_auto] md:p-10"
          >
            <div>
              <span className="eyebrow">{isAr ? "السيرة الذاتية" : "Curriculum Vitae"}</span>
              <h2 className="mt-2 font-title text-2xl text-cream">{cvTitle}</h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-muted-foreground">{cvSub}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
              <Link
                to={isAr ? "/cv" : "/en/cv"}
                onClick={openCv}
                className="elastic-press inline-flex items-center gap-2 rounded-full bg-[var(--cinema)] px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.25em] text-[var(--cream)]"
              >
                <FileText className="size-3.5" />
                {isAr ? "اقرأ السيرة" : "Read the CV"}
              </Link>
              <div className="relative inline-block">
                <button
                  type="button"
                  onClick={() => setCvMenuOpen((v) => !v)}
                  aria-haspopup="menu"
                  aria-expanded={cvMenuOpen}
                  className="elastic-press inline-flex items-center gap-2 rounded-full border border-cream/25 px-5 py-2.5 text-[12px] font-bold uppercase tracking-[0.25em] text-[var(--cream)]"
                >
                  <Download className="size-3.5" />
                  {t("about.cv_download")}
                </button>
                <AnimatePresence>
                {cvMenuOpen && (
                  <motion.div
                    role="menu"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ opacity: { duration: 0.15 }, scale: { type: "spring", stiffness: 500, damping: 24 } }}
                    style={{ transformOrigin: isAr ? "top right" : "top left" }}
                    className="absolute start-0 z-20 mt-2 min-w-[12rem] overflow-hidden rounded-xl border border-[var(--cream)]/20 bg-[var(--ink)] shadow-xl"
                  >
                    <a
                      role="menuitem"
                      href="/cv/Ahmad_Haddad_CV_AR.pdf"
                      download="Ahmad_Haddad_CV_AR.pdf"
                      onClick={() => setCvMenuOpen(false)}
                      className="elastic-press-soft flex items-center justify-between gap-4 px-4 py-3 text-sm text-[var(--cream)] hover:bg-[var(--cinema)]"
                    >
                      <span>العربية</span>
                      <span className="text-[12px] uppercase tracking-widest opacity-70">AR · PDF</span>
                    </a>
                    <a
                      role="menuitem"
                      href="/cv/Ahmad_Haddad_CV_EN.pdf"
                      download="Ahmad_Haddad_CV_EN.pdf"
                      onClick={() => setCvMenuOpen(false)}
                      className="elastic-press-soft flex items-center justify-between gap-4 border-t border-[var(--cream)]/10 px-4 py-3 text-sm text-[var(--cream)] hover:bg-[var(--cinema)]"
                    >
                      <span>English</span>
                      <span className="text-[12px] uppercase tracking-widest opacity-70">EN · PDF</span>
                    </a>
                  </motion.div>
                )}
                </AnimatePresence>
              </div>
              </div>
            </div>
            <Link
              to={isAr ? "/cv" : "/en/cv"}
              onClick={openCv}
              aria-label={isAr ? "اقرأ السيرة الذاتية" : "Read the CV"}
              className="elastic-press-soft group relative block h-44 w-32 shrink-0 overflow-hidden rounded-sm border border-[var(--ink)]/30 bg-[var(--cream)] md:h-52 md:w-40 shadow-[inset_0_0_20px_rgba(0,0,0,0.1)]"
            >
              <div className="absolute inset-0 p-3 md:p-4 opacity-60 transition-opacity duration-500 group-hover:opacity-100">
                <div className="h-1.5 w-1/2 bg-[var(--ink)]/30 rounded-full mb-4" />
                <div className="space-y-1.5">
                  <div className="h-1 w-full bg-[var(--ink)]/15 rounded-full" />
                  <div className="h-1 w-5/6 bg-[var(--ink)]/15 rounded-full" />
                  <div className="h-1 w-4/6 bg-[var(--ink)]/15 rounded-full" />
                </div>
                <div className="mt-4 space-y-1.5">
                  <div className="h-1 w-full bg-[var(--ink)]/15 rounded-full" />
                  <div className="h-1 w-full bg-[var(--ink)]/15 rounded-full" />
                  <div className="h-1 w-3/4 bg-[var(--ink)]/15 rounded-full" />
                </div>
              </div>
              <div className="absolute inset-0 grid place-items-center">
                <div className="flex flex-col items-center gap-1.5 drop-shadow-md">
                  <FileText className="size-7 text-[var(--cinema)]" />
                  <span className="text-[12px] font-bold uppercase tracking-[0.2em] text-[var(--ink)] bg-[var(--cream)]/80 px-1 rounded">CV</span>
                </div>
              </div>
              <div className="absolute inset-0 z-[2] bg-[var(--ink)]/0 opacity-0 transition-all duration-300 group-hover:bg-[var(--ink)]/5">
                <ExternalLink className="size-4 text-[var(--ink)] absolute top-2 right-2" />
              </div>
            </Link>
          </motion.section>

          {/* Studio / Team — photo of the creative team */}
          <motion.section
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ opacity: { duration: 0.25 }, y: { type: "spring", stiffness: 110, damping: 19 } }}
            className="grid gap-6 md:grid-cols-2 md:items-stretch"
          >
            <div className="relative aspect-[4/3] overflow-hidden rounded-sm bg-[var(--ink)]/40 md:aspect-auto">
              {settingsLoading || !img3 ? (
                <ImgLoader />
              ) : (
                <ElasticImage src={lightImage(img3)} alt="" className="size-full object-cover" loading="lazy" />
              )}
              <div className="grain-layer" style={{ opacity: 0.25 }} />
            </div>
            <div className="flex flex-col justify-center rounded-sm border border-cream/10 bg-[var(--surface)] p-6 md:p-8">
              <span className="eyebrow">{isAr ? "الفريق" : "Studio / Team"}</span>
              <h3 className="mt-2 font-title text-2xl text-cream">{studioName}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{studioDesc}</p>
              <a
                href={studioUrl}
                target="_blank"
                rel="noreferrer"
                className="elastic-press mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-cinema px-5 py-2.5 text-xs font-bold uppercase tracking-[0.2em] text-cream hover:bg-cinema hover:text-cream"
              >
                {studioUrl.replace(/^https?:\/\//, "")} <ExternalLink className="size-3.5" />
              </a>
            </div>
          </motion.section>

        </div>
      </div>

      <Modal open={cvOpen} onClose={() => setCvOpen(false)} label={isAr ? "السيرة الذاتية" : "CV"} isAr={isAr}>
        <div className="p-5 sm:p-10">
          <CvView lang={isAr ? "ar" : "en"} heading="h2" />
        </div>
      </Modal>
    </>
  );
}
