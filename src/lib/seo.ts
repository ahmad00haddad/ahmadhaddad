import { EMAIL, PHONE, PROFILE, SHOWREEL_ID, SITE_URL, SOCIAL_LINKS, type ProfileLang } from "./profile";

const PERSON_ID = `${SITE_URL}/#person`;
const WEBSITE_ID = `${SITE_URL}/#website`;

type PageSeo = { path: string; title: string; description: string; lang?: ProfileLang };

/** Title, description, social tags and canonical link for one page. */
export function pageHead({ path, title, description, lang = "ar" }: PageSeo) {
  const url = `${SITE_URL}${path}`;
  const hasTranslation = path === "/" || path === "/en";
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:locale", content: lang === "ar" ? "ar_JO" : "en_US" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
    links: [
      { rel: "canonical", href: url },
      ...(hasTranslation
        ? [
            { rel: "alternate", hrefLang: "ar", href: `${SITE_URL}/` },
            { rel: "alternate", hrefLang: "en", href: `${SITE_URL}/en` },
            { rel: "alternate", hrefLang: "x-default", href: `${SITE_URL}/` },
          ]
        : []),
    ],
  };
}

/** JSON-LD script entry. "<" is escaped so database text can never close the script tag. */
export function jsonLd(...graph: object[]) {
  return {
    type: "application/ld+json",
    children: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c"),
  };
}

export function personSchema(lang: ProfileLang) {
  return {
    "@type": "Person",
    "@id": PERSON_ID,
    name: lang === "ar" ? "أحمد حدّاد" : "Ahmad Haddad",
    alternateName: ["أحمد حداد", "احمد حداد", "أحمد حدّاد", "Ahmad Haddad"],
    jobTitle: PROFILE[lang].role,
    description: PROFILE[lang].bio.join(" "),
    url: `${SITE_URL}/`,
    email: EMAIL,
    telephone: PHONE,
    nationality: { "@type": "Country", name: "Jordan" },
    address: { "@type": "PostalAddress", addressLocality: "Irbid", addressCountry: "JO" },
    alumniOf: { "@type": "CollegeOrUniversity", name: "Yarmouk University" },
    knowsAbout: ["Cinematography", "Film directing", "Documentary film", "Commercials", "Photography", "Color grading", "Video editing"],
    award: [...PROFILE[lang].awards],
    sameAs: SOCIAL_LINKS,
  };
}

export const websiteSchema = {
  "@type": "WebSite",
  "@id": WEBSITE_ID,
  url: `${SITE_URL}/`,
  name: "Ahmad Haddad",
  alternateName: "أحمد حدّاد",
  inLanguage: ["ar", "en"],
  publisher: { "@id": PERSON_ID },
};

export function profilePageSchema(path: string, lang: ProfileLang) {
  return {
    "@type": "ProfilePage",
    url: `${SITE_URL}${path}`,
    inLanguage: lang,
    isPartOf: { "@id": WEBSITE_ID },
    mainEntity: { "@id": PERSON_ID },
  };
}

export const showreelSchema = {
  "@type": "VideoObject",
  name: "Director's Showreel | Ahmad Haddad",
  description: "Showreel of Ahmad Haddad, Jordanian director and cinematographer.",
  thumbnailUrl: `${SITE_URL}/showreel.webp`,
  embedUrl: `https://www.youtube.com/embed/${SHOWREEL_ID}`,
  uploadDate: "2026-12-12T14:08:17-08:00",
  duration: "PT1M1S",
  creator: { "@id": PERSON_ID },
};

export function serviceSchema(s: { title: string; description?: string | null }) {
  return {
    "@type": "Service",
    name: s.title,
    ...(s.description ? { description: s.description } : {}),
    provider: { "@id": PERSON_ID },
    areaServed: { "@type": "Country", name: "Jordan" },
  };
}
