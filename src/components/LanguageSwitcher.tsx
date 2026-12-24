import { useTranslation } from "react-i18next";
import { useNavigate, useRouterState } from "@tanstack/react-router";
import globalI18n, { applyDir, LANG_STORAGE_KEY } from "@/i18n";
import { Globe } from "lucide-react";

export function LanguageSwitcher() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const isEnglishPage = useRouterState({ select: (s) => s.location.pathname.replace(/\/$/, "") === "/en" });
  const toggle = () => {
    if (isEnglishPage) {
      // Saved first: leaving /en makes I18nBoundary read the saved language again.
      window.localStorage.setItem(LANG_STORAGE_KEY, "ar");
      globalI18n.changeLanguage("ar");
      navigate({ to: "/" });
      return;
    }
    const next = globalI18n.language === "ar" ? "en" : "ar";
    globalI18n.changeLanguage(next);
    applyDir(next);
  };
  return (
    <button
      onClick={toggle}
      className="elastic-press inline-flex items-center gap-2 rounded-full border border-brass/40 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-brass transition-colors hover:bg-brass hover:text-[var(--surface-deep)]"
      aria-label="Switch language"
    >
      <Globe className="size-3.5" />
      {t("lang.switch")}
    </button>
  );
}
