import { createFileRoute, Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { motion, useInView, animate, AnimatePresence, useReducedMotion } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Linkedin,
  Instagram,
  Facebook,
  Youtube,
  Loader2,
  Play,
  X,
} from "lucide-react";
import { useSettings, useContent } from "@/lib/use-settings";
import { SHOWREEL_ID } from "@/lib/profile";
import { jsonLd, pageHead, personSchema, showreelSchema, websiteSchema } from "@/lib/seo";
import { loadForSsr } from "@/lib/ssr-content";
import { Magnetic } from "@/components/MagneticButton";
import { ElasticImage } from "@/components/ElasticImage";
import { lightImage } from "@/lib/light-image";
import { PhotoLightbox } from "@/components/PhotoLightbox";
import { WorkLink, WorkPopup } from "@/components/WorkPopup";
import { WORK_DETAILS } from "@/lib/work-details";


function LogoItem({ c }: { c: any }) {
  const img = (
    <ElasticImage
      src={lightImage(c.logo_url)}
      alt={c.name}
      width={180}
      height={80}
      decoding="async"
      className="logo-img h-full w-full object-contain opacity-30 grayscale transition-all duration-500 hover:opacity-100 hover:grayscale-0 hover:scale-[1.05]"
    />
  );

  return (
    <div className="logo-item flex h-16 w-[180px] shrink-0 items-center justify-center md:h-20 md:w-[220px]">
      {c.url ? (
        <a href={c.url} target="_blank" rel="noreferrer" className="elastic-press-soft block h-full w-full">
          {img}
        </a>
      ) : (
        img
      )}
    </div>
  );
}

// Camera frame rates; each one is the matching multiple of the 24 fps base speed.
const FRAME_RATES = [
  { fps: 24, speed: 1 },
  { fps: 48, speed: 2 },
  { fps: 120, speed: 5 },
];

/** Marquee speed control, labelled in frames per second. */
function SpeedDial({ value, onChange, label }: { value: number; onChange: (speed: number) => void; label: string }) {
  return (
    <div
      role="group"
      aria-label={label}
      dir="ltr"
      className="mx-auto mt-8 flex w-fit items-center rounded-full border border-cream/15 p-[3px] pe-4"
    >
      {FRAME_RATES.map(({ fps, speed }) => {
        const active = speed === value;
        return (
          <button
            key={fps}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(speed)}
            className={`relative h-10 w-14 font-sans text-[15px] tabular-nums transition-colors duration-300 ${
              active ? "font-medium text-cream" : "text-cream/60 hover:text-cream"
            }`}
          >
            {active && (
              <motion.span
                layoutId="speed-dial-thumb"
                transition={{ type: "spring", stiffness: 260, damping: 28 }}
                className="absolute inset-0 rounded-full bg-cinema/30"
              />
            )}
            <span className="relative">{fps}</span>
          </button>
        );
      })}
      <span className="ms-2 font-sans text-[12px] text-cream/60">fps</span>
    </div>
  );
}

function ImgLoader({ className = "" }: { className?: string }) {
  return (
    <div className={`grid size-full place-items-center bg-[var(--ink)]/40 ${className}`}>
      <Loader2 className="size-5 animate-spin text-[var(--cream)]/60" />
    </div>
  );
}

type WorkRow = {
  id: string;
  title: string;
  title_en?: string | null;
  description?: string | null;
  description_en?: string | null;
  image_url: string;
  video_url?: string | null;
  external_url?: string | null;
};

type ClientRow = { id: string; name: string; logo_url: string; url?: string | null };

export const Route = createFileRoute("/")({
  validateSearch: (search: Record<string, unknown>): { work?: string } => ({
    work: typeof search.work === "string" && search.work ? search.work : undefined,
  }),
  loader: async () => {
    const [works, clients] = await Promise.all([loadForSsr<WorkRow>("works"), loadForSsr<ClientRow>("clients")]);
    // Only the preview works are shown here, so keep the rest out of the page's HTML.
    return { works: works?.slice(0, 3) ?? null, clients };
  },
  head: () => ({
    ...pageHead({
      path: "/",
      title: "أحمد حدّاد | مدير تصوير ومخرج ومصور سينمائي في إربد، الأردن",
      description:
        "أحمد حدّاد، مدير تصوير (DOP) ومخرج ومصور سينمائي من إربد، الأردن. أفلام قصيرة ووثائقيات وإعلانات سينمائية وتصوير فوتوغرافي داخل الأردن وخارجه.",
    }),
    scripts: [jsonLd(personSchema("ar"), websiteSchema, showreelSchema)],
  }),
  component: HomePage,
});

function HomePage() {
  const { t, i18n } = useTranslation();
  const isAr = i18n.language === "ar";
  const ssr = Route.useLoaderData();
  const { work: popupId } = Route.useSearch();
  const { settings, loading: settingsLoading } = useSettings();
  const { rows: worksRows, loading: worksLoading } = useContent<WorkRow>("works", { publishedOnly: true, initial: ssr.works });
  const { rows: clientsRows } = useContent<ClientRow>("clients", { publishedOnly: true, initial: ssr.clients });
  const [openWork, setOpenWork] = useState<WorkRow | null>(null);
  const [openPhoto, setOpenPhoto] = useState<WorkRow | null>(null);
  const closePhoto = useCallback(() => setOpenPhoto(null), []);
  const isLetter = (w: WorkRow) => {
    const d = isAr ? w.description || "" : w.description_en || w.description || "";
    return !w.external_url && !w.video_url && d.trim().length > 80;
  };
  const [reelOpen, setReelOpen] = useState(false);

  useEffect(() => {
    if (!reelOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setReelOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [reelOpen]);
  const [marqueeSpeed, setMarqueeSpeed] = useState(1);
  const trackRef = useRef<HTMLDivElement>(null);
  
  // Play from script: React does not put `muted` in the server HTML, so autoplay alone is unreliable.
  const loopRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  useEffect(() => {
    const v = loopRef.current;
    if (!v) return;
    if (reduceMotion || reelOpen) return v.pause();
    v.muted = true;
    v.play().catch(() => {});
  }, [reduceMotion, reelOpen]);

  useEffect(() => {
    let raf: number;
    const checkCenter = () => {
      const centerX = window.innerWidth / 2;
      const items = document.querySelectorAll(".logo-item");
      const imgs = document.querySelectorAll(".logo-img");
      
      items.forEach((item, i) => {
        const rect = item.getBoundingClientRect();
        const itemCenter = rect.left + rect.width / 2;
        const dist = Math.abs(centerX - itemCenter);
        if (dist < 150) {
          imgs[i]?.classList.add("is-center");
        } else {
          imgs[i]?.classList.remove("is-center");
        }
      });
      raf = requestAnimationFrame(checkCenter);
    };
    raf = requestAnimationFrame(checkCenter);
    return () => cancelAnimationFrame(raf);
  }, []);

  useEffect(() => {
    if (!trackRef.current) return;
    const animations = trackRef.current.getAnimations();
    const anim = animations.find((a: any) => a.animationName === "marquee-x");
    if (anim) {
      animate(anim.playbackRate, marqueeSpeed, {
        duration: 0.8,
        ease: "easeInOut",
        onUpdate: (v) => {
          anim.playbackRate = v;
        },
      });
    }
  }, [marqueeSpeed]);

  const previewWorks = worksRows.slice(0, 3);
  return (
    <>
      {/* ============ HERO — showreel loop first, identity band under it ============ */}
      <section
        dir="ltr"
        className="bg-[var(--ink)] p-3 md:p-4"
      >
        <div
          dir={isAr ? "rtl" : "ltr"}
          className="relative flex flex-col overflow-hidden rounded-sm lg:mx-auto lg:max-w-[max(760px,calc((100svh-216px)*2.4))]"
          style={{ backgroundColor: "var(--cinema)" }}
        >
          <div className="grain-layer" />

          {/* The loop: muted, anamorphic shots only, always shown at its full 2.4:1 frame */}
          <div className="relative z-[2] aspect-[12/5] w-full overflow-hidden bg-black">
            <video
              ref={loopRef}
              src="/hero-loop.mp4"
              poster="/hero-poster.webp"
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              className="absolute inset-0 size-full object-cover"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[var(--ink)]/85 via-[var(--ink)]/15 to-transparent"
              aria-hidden="true"
            />
            <h1
              className={`absolute bottom-2 start-4 text-[var(--cream)] md:bottom-7 md:start-10 ${
                isAr
                  ? "font-arabic text-[clamp(2.25rem,7vw,6.5rem)] leading-none"
                  : "font-display text-[clamp(1.75rem,7vw,6rem)] font-bold leading-none"
              }`}
            >
              {isAr ? "أحمد حدّاد" : "Ahmad Haddad"}
            </h1>
          </div>

          <div className="relative z-[2] flex shrink-0 items-center justify-between gap-6 px-5 py-5 text-[var(--cream)] md:px-10">
            <div className="flex w-full flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <div>
              <p className="text-xl font-bold md:text-2xl">{t("home.hero_role")}</p>
              <p className="mt-1 text-sm text-[var(--cream)]/90 md:text-base">{t("home.hero_place")}</p>
              </div>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => setReelOpen(true)}
                  className="elastic-press inline-flex items-center gap-2 rounded-full bg-[var(--cream)] px-5 py-2.5 text-xs font-bold text-[var(--ink)]"
                >
                  <Play className="size-3.5 fill-current" /> {t("home.showreel_cta")}
                </button>
                <Link
                  to="/contact"
                  className="elastic-press inline-block rounded-full border border-[var(--cream)] px-5 py-[9px] text-xs font-bold text-[var(--cream)]"
                >
                  {t("home.capture_now")}
                </Link>
              </div>
              <div className="flex items-center gap-2.5">
                {[
                  { Icon: Linkedin, name: "LinkedIn", href: "https://www.linkedin.com/in/ahmad00haddad/" },
                  { Icon: Instagram, name: "Instagram", href: "https://www.instagram.com/ahmad00haddad/" },
                  { Icon: Facebook, name: "Facebook", href: "https://www.facebook.com/ahmad00haddad/" },
                  { Icon: Youtube, name: "YouTube", href: "https://www.youtube.com/@ahmad00haddad" },
                ].map(({ Icon, name, href }) => (
                  <Magnetic key={name} strength={0.15} radius={60}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={name}
                      className="elastic-press grid size-8 place-items-center rounded-full bg-[var(--ink)] text-[var(--cream)]"
                    >
                      <Icon className="size-3.5" />
                    </a>
                  </Magnetic>
                ))}
              </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ STATS STRIP ============ */}
      <section className="border-y border-[var(--cream)]/10 bg-[var(--ink)] py-12 overflow-hidden">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.6, staggerChildren: 0.15 }}
          className="mx-auto grid max-w-6xl grid-cols-3 gap-6 px-6"
        >
          <Stat number={settings.stats.years} label={t("home.stats.years")} />
          <Stat number={settings.stats.projects} label={t("home.stats.projects")} />
          <Stat number={settings.stats.clients} label={t("home.stats.clients")} />
        </motion.div>
      </section>


      {/* ============ WORK PREVIEW ============ */}
      <section className="bg-[var(--ink)] py-24">
        <div className="mx-auto max-w-7xl px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.5 }}
            transition={{ duration: 0.6 }}
            className="mb-10 flex items-end justify-between"
          >
            <h2 className="text-3xl font-bold text-cream md:text-5xl">
              {t("home.preview_title")}
            </h2>
            <Link
              to="/work"
              className="elastic-press inline-flex items-center gap-2 cue-link text-xs font-bold uppercase tracking-[0.2em] story-link"
            >
              {t("home.preview_cta")} <ArrowRight className="size-3.5 rtl:-scale-x-100" />
            </Link>
          </motion.div>
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
            {worksLoading
              ? [0, 1, 2].map((i) => (
                  <div
                    key={i}
                    className="aspect-[4/5] overflow-hidden rounded-sm bg-[var(--surface-deep)]"
                  >
                    <ImgLoader />
                  </div>
                ))
              : previewWorks.length === 0
              ? (
                <p className="col-span-full text-center text-sm text-muted-foreground">
                  {isAr ? "لا توجد أعمال منشورة بعد." : "No published works yet."}
                </p>
              )
              : previewWorks.map((w: WorkRow, i: number) => {
                  const title = (isAr ? w.title : w.title_en || w.title) || "";
                  const card = (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{
                        opacity: { duration: 0.25, delay: i * 0.06 },
                        y: { type: "spring", stiffness: 140, damping: 20, delay: i * 0.06 },
                      }}
                      className="group relative aspect-[4/5] overflow-hidden rounded-sm bg-[var(--surface-deep)]"
                    >
                      <ElasticImage
                        src={lightImage(w.image_url)}
                        alt={title}
                        loading="lazy"
                        className="size-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-cinema/90 via-cinema/20 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                      {!w.external_url && !WORK_DETAILS[w.id] && (
                        <button
                          type="button"
                          onClick={() => setOpenPhoto(w)}
                          aria-label={isAr ? `افتح الصورة: ${title}` : `Open photo: ${title}`}
                          className="absolute inset-0 z-[1] cursor-zoom-in"
                        />
                      )}
                      {isLetter(w) && (
                        <button
                          type="button"
                          onClick={() => setOpenWork(w)}
                          className="elastic-press absolute right-3 top-3 z-[2] rounded-full border border-cream/30 bg-[var(--ink)]/80 px-3 py-2 text-[12px] font-bold text-cream hover:border-cinema hover:bg-cinema"
                        >
                          {isAr ? "اقرأ الرسالة" : "Read the letter"}
                        </button>
                      )}
                      {title && (
                        <div className="absolute inset-x-0 bottom-0 p-4 text-cream opacity-0 translate-y-2 transition-all group-hover:opacity-100 group-hover:translate-y-0">
                          <div className="text-sm font-bold">{title}</div>
                        </div>
                      )}
                    </motion.div>
                  );
                  if (WORK_DETAILS[w.id]) {
                    return (
                      <WorkLink key={w.id} id={w.id} host="/" className="elastic-press-soft block">
                        {card}
                      </WorkLink>
                    );
                  }
                  return w.external_url ? (
                    <a key={w.id} href={w.external_url} target="_blank" rel="noreferrer" className="elastic-press-soft">{card}</a>
                  ) : (
                    <div key={w.id}>{card}</div>
                  );
                })}
          </div>

        </div>
      </section>

      {/* ============ TRUSTED BY — marquee logos ============ */}
      {clientsRows.length > 0 && (
        <section className="relative overflow-hidden border-t border-[var(--cream)]/10 bg-[var(--ink)] py-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.6 }}
            className="mx-auto mb-12 max-w-3xl px-6 text-center"
          >
            <span className="eyebrow">
              {t("home.trusted_eyebrow")}
            </span>
            <h2
              className={
                isAr
                  ? "font-arabic mt-4 text-4xl font-bold text-[var(--cream)] md:text-5xl"
                  : "font-display mt-4 text-4xl font-bold text-[var(--cream)] md:text-5xl"
              }
            >
              {t("home.trusted_title")}
            </h2>
            <p className="mt-3 text-sm text-[var(--cream)]/70">
              {t("home.trusted_sub")}
            </p>
            <SpeedDial value={marqueeSpeed} onChange={setMarqueeSpeed} label={isAr ? "سرعة الشريط" : "Strip speed"} />
          </motion.div>

          <div
            dir="ltr"
            className="marquee-pause group relative"
            style={{
              maskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
              WebkitMaskImage:
                "linear-gradient(to right, transparent, black 8%, black 92%, transparent)",
            }}
          >
            <div
              ref={trackRef}
              className="marquee-track flex items-center gap-8 px-6"
              style={{ "--marquee-duration": `${Math.max(12, clientsRows.length * 2)}s` } as React.CSSProperties}
            >
              {[...clientsRows, ...clientsRows, ...clientsRows].map((c, i) => (
                <LogoItem key={`${c.id}-${i}`} c={c} />
              ))}
            </div>
          </div>
        </section>
      )}

      <AnimatePresence>
        {reelOpen && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center bg-[var(--ink)]/90 p-4 backdrop-blur-sm sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setReelOpen(false)}
          >
            <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                onClick={() => setReelOpen(false)}
                aria-label="close"
                className="elastic-press mb-3 ml-auto grid size-9 place-items-center rounded-full bg-[var(--cream)]/15 text-[var(--cream)]"
              >
                <X className="size-4" />
              </button>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${SHOWREEL_ID}?autoplay=1&rel=0`}
                title={t("home.showreel_title")}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                allowFullScreen
                className="aspect-video w-full rounded-sm border-0"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <WorkPopup id={popupId} host="/" />

      <PhotoLightbox
        photo={openPhoto && { src: openPhoto.image_url, title: (isAr ? openPhoto.title : openPhoto.title_en || openPhoto.title) || "" }}
        isAr={isAr}
        onClose={closePhoto}
        onReadLetter={
          openPhoto && isLetter(openPhoto)
            ? () => {
                setOpenPhoto(null);
                setOpenWork(openPhoto);
              }
            : undefined
        }
      />

      <AnimatePresence>

        {openWork && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpenWork(null)}
          >
            <div className="absolute inset-0 bg-[var(--ink)]/85 backdrop-blur-sm" />
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.98 }}
              transition={{
                opacity: { duration: 0.2 },
                y: { type: "spring", stiffness: 320, damping: 24 },
                scale: { type: "spring", stiffness: 320, damping: 24 },
              }}
              onClick={(e) => e.stopPropagation()}
              dir={isAr ? "rtl" : "ltr"}
              className="relative z-[2] max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-sm border border-[var(--cream)]/15 bg-[var(--cream)] text-[var(--ink)] shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]"
              style={{
                backgroundImage:
                  "radial-gradient(circle at 20% 10%, rgba(14,14,14,0.05), transparent 50%), radial-gradient(circle at 80% 90%, rgba(14,14,14,0.07), transparent 55%)",
              }}
            >
              <button
                type="button"
                onClick={() => setOpenWork(null)}
                aria-label="close"
                className={`elastic-press sticky top-3 z-[5] grid size-9 place-items-center rounded-full bg-[var(--ink)]/15 text-[var(--ink)] backdrop-blur-sm transition-colors hover:bg-[var(--ink)]/30 ${isAr ? "float-left ml-3" : "float-right mr-3"}`}
                style={{ marginTop: "0.75rem" }}
              >
                <X className="size-4" />
              </button>
              <div className="relative px-7 py-10 sm:px-12 sm:py-14">
                <div className="grain-layer pointer-events-none absolute inset-0" style={{ opacity: 0.35, mixBlendMode: "multiply" }} />
                <div className="mb-6 text-center">
                  <span className="text-[12px] font-bold uppercase tracking-[0.4em] text-[var(--cinema)]">
                    {isAr ? "رسالة" : "A Letter"}
                  </span>
                  <div className="mx-auto mt-3 h-px w-16 bg-[var(--cinema)]/40" />
                  <h3 className={`mt-4 text-2xl ${isAr ? "font-title" : "font-serif italic"}`}>
                    {isAr ? openWork.title : (openWork.title_en || openWork.title)}
                  </h3>
                </div>
                <article
                  className={`whitespace-pre-line text-[15px] leading-[2] sm:text-[16px] sm:leading-[2.05] ${isAr ? "font-arabic-body text-right" : "font-serif text-left"}`}
                  style={{ textWrap: "pretty" as any }}
                >
                  {isAr
                    ? (openWork.description || "")
                    : (openWork.description_en || openWork.description || "")}
                </article>
                <div className="mt-10 text-center">
                  <div className="mx-auto h-px w-12 bg-[var(--cinema)]/40" />
                  <p className={`mt-4 text-[12px] uppercase tracking-[0.35em] text-[var(--cinema)]`}>
                    — {isAr ? "أحمد حدّاد" : "Ahmad Haddad"}
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function Stat({ number, label }: { number: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const reduceMotion = useReducedMotion();

  // Parse prefix (e.g. "+"), numeric portion, and suffix (e.g. "+", "K")
  const match = number.match(/^(\D*)(\d+)(.*)$/);
  const prefix = match?.[1] ?? "";
  const target = match ? parseInt(match[2], 10) : 0;
  const suffix = match?.[3] ?? "";

  // null until the count-up starts, so the server HTML holds the real number
  const [display, setDisplay] = useState<number | null>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!inView || !target) return;
    if (reduceMotion) {
      setDisplay(target);
      setDone(true);
      return;
    }
    const controls = animate(0, target, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
      onComplete: () => setDone(true),
    });
    return () => controls.stop();
  }, [inView, target, reduceMotion]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6 }}
      className="text-center"
    >
      <div className="font-display text-4xl font-bold text-cinema md:text-5xl tabular-nums relative inline-block">
        <span key={done ? "done" : "counting"} className={done ? "elastic-bump" : undefined}>
          {match ? `${prefix}${display ?? target}${suffix}` : number}
        </span>
      </div>
      <div className="mt-1 text-[12px] font-bold uppercase tracking-[0.25em] text-muted-foreground">
        {label}
      </div>
    </motion.div>
  );
}
