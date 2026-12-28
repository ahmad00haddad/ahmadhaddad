import { type ReactNode } from "react";
import { Aperture } from "lucide-react";
import { useSettings } from "@/lib/use-settings";
import { useTranslation } from "react-i18next";

/**
 * Cinematic page header — red canvas with grain, matching the hero on /.
 */
export function PageHero({
  kicker,
  title,
  subtitle,
  children,
  dir = "rtl",
}: {
  kicker?: string;
  title: ReactNode;
  subtitle?: ReactNode;
  children?: ReactNode;
  dir?: "rtl" | "ltr";
}) {
  const { settings } = useSettings();
  const { i18n } = useTranslation();
  const isAr = i18n.language === "ar";

  const defaultKicker = isAr
    ? `${settings.brand.name_ar} · ${settings.brand.tagline_ar}`
    : "HADDAD · CINEMATOGRAPHER";

  return (
    <section dir={dir} className="bg-[var(--ink)] p-3 md:p-4">
      <div
        className="relative overflow-hidden rounded-sm"
        style={{ backgroundColor: "var(--cinema)" }}
      >
        <div className="grain-layer" />
        <div className="relative z-[2] px-6 py-16 md:px-12 md:py-24 text-[var(--cream)]">
          <div className="mb-6 flex items-center gap-3">
            <Aperture className="size-8" strokeWidth={1.3} />
            <span className="text-[12px] font-bold uppercase tracking-[0.3em]">
              {kicker ?? defaultKicker}
            </span>
          </div>
          <h1 className="font-arabic text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.95] tracking-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="mt-5 max-w-2xl text-sm leading-relaxed opacity-90 md:text-base">
              {subtitle}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
