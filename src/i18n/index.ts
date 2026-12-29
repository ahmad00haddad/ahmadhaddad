import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import ar from "./ar.json";
import en from "./en.json";

export const SUPPORTED_LANGS = ["ar", "en"] as const;
export type Lang = (typeof SUPPORTED_LANGS)[number];
/** Addresses under /en are always English, whatever language the visitor saved. */
export const isEnglishPath = (pathname: string) => /^\/en(\/|$)/.test(pathname);
/** Holds only a language the visitor picked with the switch button. */
export const LANG_CHOICE_KEY = "haddad-lang-choice";

/**
 * Runs in <head> before the page paints and leaves the visitor's language in window.__visitorLang:
 * their own choice first, then the device language (Arabic, or English for everything else).
 * Search engines and link previews report English devices, so they keep the Arabic page that is served;
 * English has its own address at /en. The admin panel is Arabic unless English was picked.
 */
export const VISITOR_LANG_SCRIPT = `(function(){var l="ar";try{var c=localStorage.getItem("${LANG_CHOICE_KEY}");if(c==="ar"||c==="en")l=c;else if(!/^\\/(admin|auth)/.test(location.pathname)&&!/bot\\b|crawl|spider|slurp|preview|facebookexternalhit|whatsapp|lighthouse|google-inspectiontool/i.test(navigator.userAgent))l=/^ar/i.test(navigator.language||"ar")?"ar":"en"}catch(e){}window.__visitorLang=l})();`;

export function visitorLang(): Lang {
  return (window as { __visitorLang?: Lang }).__visitorLang ?? "ar";
}

export function savedLang(): Lang | null {
  try {
    const choice = window.localStorage.getItem(LANG_CHOICE_KEY);
    return choice === "ar" || choice === "en" ? choice : null;
  } catch {
    return null;
  }
}

export function saveLang(lang: Lang) {
  try {
    window.localStorage.setItem(LANG_CHOICE_KEY, lang);
  } catch {
    // Storage can be blocked; the switch still works for this visit.
  }
}

if (!i18n.isInitialized) {
  i18n.use(initReactI18next).init({
    resources: {
      ar: { translation: ar },
      en: { translation: en },
    },
    lng: "ar",
    fallbackLng: "ar",
    supportedLngs: ["ar", "en"],
    interpolation: { escapeValue: false },
  });
}

/** Always-English instance for the /en page. */
export const enI18n = i18n.createInstance();
enI18n.init({
  resources: { en: { translation: en } },
  lng: "en",
  fallbackLng: "en",
  interpolation: { escapeValue: false },
});

export function applyDir(lang: string) {
  if (typeof document === "undefined") return;
  const dir = lang === "ar" ? "rtl" : "ltr";
  document.documentElement.setAttribute("dir", dir);
  document.documentElement.setAttribute("lang", lang);
}

export default i18n;
