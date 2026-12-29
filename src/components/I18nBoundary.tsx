import { useEffect, useState, type ReactNode } from "react";
import { I18nextProvider, useTranslation } from "react-i18next";
import { useRouterState } from "@tanstack/react-router";
import globalI18n, { applyDir, enI18n, isEnglishPath, savedLang, visitorLang } from "@/i18n";

export function I18nBoundary({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  // Under /en the address decides the language, not the visitor's saved choice.
  const isEnglishPage = useRouterState({ select: (s) => isEnglishPath(s.location.pathname) });

  // Pages are served in Arabic; after hydration, switch to the visitor's language (avoids SSR mismatch).
  useEffect(() => {
    // Leaving /en without a saved choice keeps English for the rest of the visit.
    const lang = isEnglishPage ? "en" : (savedLang() ?? (mounted ? i18n.language : visitorLang()));
    if (lang !== i18n.language) {
      globalI18n.changeLanguage(lang);
    }
    setMounted(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEnglishPage]);

  useEffect(() => {
    applyDir(isEnglishPage ? "en" : i18n.language);
    if (mounted) {
      document.documentElement.classList.remove("lang-pending");
    }
  }, [i18n.language, mounted, isEnglishPage]);

  // A separate instance keeps English out of the shared one, which serves other requests on the server.
  if (isEnglishPage) {
    return (
      <I18nextProvider i18n={enI18n}>
        <div lang="en" dir="ltr">{children}</div>
      </I18nextProvider>
    );
  }
  // During SSR + first client render, force Arabic markup so hydration matches
  if (!mounted) {
    return <div lang="ar" dir="rtl">{children}</div>;
  }
  return <>{children}</>;
}
