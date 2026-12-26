import { Link } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, useScroll, useMotionValueEvent, AnimatePresence } from "framer-motion";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { useSettings } from "@/lib/use-settings";

const navItems = [
  { to: "/", key: "nav.home" },
  { to: "/about", key: "nav.about" },
  { to: "/work", key: "nav.work" },
  { to: "/services", key: "nav.services" },
  { to: "/contact", key: "nav.contact" },
] as const;

export function Header() {
  const { t, i18n } = useTranslation();
  const { settings } = useSettings();
  const isAr = i18n.language === "ar";
  const brandAr = settings.brand.name_ar || "أحمد حدّاد";
  const brandEn = settings.brand.name_en || "Haddad";
  const [open, setOpen] = useState(false);
  const [isPill, setIsPill] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsScrolled(latest > 4);
    // Two thresholds, so resting near one of them cannot toggle the header back and forth.
    setIsPill((pill) => !open && latest > (pill ? 80 : 120));
  });

  // Fixed height: shrinking to the pill must not move the page, or scrolling flickers.
  return (
    <header
      className={`sticky top-0 z-50 flex h-[68px] items-start justify-center w-full md:h-20 px-0 pt-0 md:pt-2 pointer-events-none transition-colors duration-200 ${
        isScrolled && !isPill ? "bg-[var(--surface-deep)]/95 backdrop-blur-md" : ""
      }`}
    >
      <motion.div
        layout
        transition={{ type: "spring", stiffness: 400, damping: 30 }}
        className={`pointer-events-auto flex items-center justify-between overflow-hidden transition-all duration-300 ${
          isPill
            ? "rounded-full px-5 py-2 gap-4 backdrop-blur-md border border-[var(--border)]/40 bg-[var(--surface-deep)]/85 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)]"
            : "px-6 py-4 w-full max-w-7xl gap-6 bg-transparent border-transparent"
        }`}
      >
        <Link
          to="/"
          className="elastic-press-soft flex items-center gap-3 text-foreground shrink-0"
          onClick={() => setOpen(false)}
        >
          {settings.brand.logo_url && (
            <motion.img
              layout
              src={settings.brand.logo_url}
              alt={isAr ? brandAr : brandEn}
              className={`${isPill ? "h-7 md:h-8" : "h-9 md:h-10"} w-auto transition-all`}
            />
          )}
          <AnimatePresence mode="popLayout">
            {(!isPill || !settings.brand.logo_url) && (
              <motion.span
                layout
                initial={{ opacity: 0, width: 0, filter: "blur(4px)" }}
                animate={{ opacity: 1, width: "auto", filter: "blur(0px)" }}
                exit={{ opacity: 0, width: 0, filter: "blur(4px)" }}
                transition={{ duration: 0.2 }}
                className={`text-xl md:text-2xl font-black tracking-tight whitespace-nowrap overflow-hidden ${isAr ? "font-arabic" : ""}`}
              >
                {isAr ? brandAr : brandEn}
              </motion.span>
            )}
          </AnimatePresence>
        </Link>

        <AnimatePresence mode="popLayout">
          {!isPill && (
            <motion.nav
              layout
              initial={{ opacity: 0, filter: "blur(4px)" }}
              animate={{ opacity: 1, filter: "blur(0px)" }}
              exit={{ opacity: 0, filter: "blur(4px)" }}
              transition={{ duration: 0.2 }}
              className="hidden items-center gap-7 lg:flex whitespace-nowrap"
            >
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="nav-cue text-sm uppercase tracking-wider transition-colors hover:text-foreground"
                  activeProps={{ className: "is-active text-foreground" }}
                  inactiveProps={{ className: "text-muted-foreground" }}
                  activeOptions={{ exact: item.to === "/" }}
                >
                  {t(item.key)}
                </Link>
              ))}
              <LanguageSwitcher />
            </motion.nav>
          )}
        </AnimatePresence>

        <button
          className="elastic-press lg:hidden shrink-0"
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
      </motion.div>

      <AnimatePresence>
        {open && (
          <motion.nav
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{
              opacity: { duration: 0.18 },
              y: { type: "spring", stiffness: 380, damping: 26 },
              scale: { type: "spring", stiffness: 380, damping: 26 },
            }}
            className="absolute left-2 right-2 top-20 flex flex-col gap-1 rounded-sm border border-border bg-[var(--surface-deep)] px-6 py-4 shadow-2xl lg:hidden pointer-events-auto"
          >
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setOpen(false)}
                className="elastic-press-soft rounded-md px-3 py-3 text-base hover:bg-white/5 hover:text-foreground"
                activeProps={{ className: "eyebrow-mark text-foreground" }}
                inactiveProps={{ className: "text-muted-foreground" }}
                activeOptions={{ exact: item.to === "/" }}
              >
                {t(item.key)}
              </Link>
            ))}
            <div className="px-3 pt-2">
              <LanguageSwitcher />
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
