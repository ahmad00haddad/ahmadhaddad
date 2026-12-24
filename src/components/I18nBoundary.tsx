import { useEffect, useState, type ReactNode } from "react";
import { I18nextProvider, useTranslation } from "react-i18next";
import { useRouterState } from "@tanstack/react-router";
import globalI18n, { applyDir, enI18n, LANG_STORAGE_KEY } from "@/i18n";

export function I18nBoundary({ children }: { children: ReactNode }) {
  const { i18n } = useTranslation();
  const [mounted, setMounted] = useState(false);
  // On /en the address decides the language, not the visitor's saved choice.
  const isEnglishPage = useRouterState({ select: (s) => s.location.pathname.replace(/\/$/, "") === "/en" });

  // After hydration, sync language from localStorage (avoids SSR mismatch)
  useEffect(() => {
    const stored = isEnglishPage ? "en" : window.localStorage.getItem(LANG_STORAGE_KEY);
    if (stored && stored !== i18n.language) {
      globalI18n.changeLanguage(stored);
    }
    setMounted(true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isEnglishPage]);

  useEffect(() => {
    applyDir(isEnglishPage ? "en" : i18n.language);
    if (mounted) {
      window.localStorage.setItem(LANG_STORAGE_KEY, i18n.language);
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
