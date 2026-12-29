import { useTranslation } from "react-i18next";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import globalI18n, { applyDir, isEnglishPath, saveLang } from "@/i18n";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const toggle = () => {
    if (isEnglishPath(pathname)) {
      // Saved first: leaving /en makes I18nBoundary read the saved language again.
      saveLang("ar");
      globalI18n.changeLanguage("ar");
      // The Arabic page has the same address without /en.
      navigate({ to: pathname.replace(/^\/en/, "") || "/" });
      return;
    }
    const next = globalI18n.language === "ar" ? "en" : "ar";
    saveLang(next);
    globalI18n.changeLanguage(next);
    applyDir(next);
  };
  return (
    <button
      onClick={toggle}
      className="elastic-press inline-flex items-center gap-2 rounded-full border border-brass/70 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-cream transition-colors hover:bg-brass"
      aria-label="Switch language"
    >
      <Globe className="size-3.5" />
      {t("lang.switch")}
    </button>
  );
}
