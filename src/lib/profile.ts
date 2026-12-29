// Public facts about Ahmad, shared by the visible profile sections and the structured data,
// so search engines always read the same thing visitors do.
export const SITE_URL = "https://ahmadhaddad.lovable.app";
export const SHOWREEL_ID = "m2NILzyQTDA";

export const SOCIAL_LINKS = [
  "https://www.instagram.com/ahmad00haddad/",
  "https://www.linkedin.com/in/ahmad00haddad/",
  "https://www.youtube.com/@ahmad00haddad",
  "https://www.behance.net/ahmad00haddad",
  "https://www.facebook.com/ahmad00haddad/",
];

export const EMAIL = "ahmad000haddad@gmail.com";
export const PHONE = "+962 79 925 6345";

export type ProfileLang = "ar" | "en";

export const PROFILE = {
  ar: {
    heading: "أحمد حدّاد باختصار",
    role: "مدير تصوير (DOP) / مخرج ومصور سينمائي",
    bio: [
      "أحمد حدّاد مدير تصوير ومخرج ومصور سينمائي أردني مقيم في إربد، ومؤسس فريق Faii House. بدأ بالتصوير الفوتوغرافي عام 2014 ودخل السينما عام 2018.",
      "صوّر أفلاماً قصيرة ووثائقيات وإعلانات في الأردن والإمارات والسعودية وتونس والمغرب وموريتانيا، ويعمل بشكل مستقل على المشاريع في الأردن وخارجه.",
    ],
    awardsTitle: "جوائز ومشاركات",
    awards: [
      "عزوتي: المركز الثاني في مسابقة الجزيرة الوثائقية 2022",
      "فيلم السلامة المرورية: المركز الأول، فئة الشباب، Global Youth Coalition for Road Safety 2022",
      "خطأ 017: جائزة أفضل فيلم من منتور العربية",
      "بكير (إدارة التصوير مع يمان عزايزة، ومونتاج وتلوين): ترشيح رسمي في فئة الأفلام العربية القصيرة، واختيار رسمي في مهرجان AIU السينمائي الدولي في الكويت",
    ],
  },
  en: {
    heading: "Ahmad Haddad in brief",
    role: "Director of Photography (DOP) / Director & Cinematographer",
    bio: [
      "Ahmad Haddad is a Jordanian director of photography, director and cinematographer based in Irbid, Jordan, and the founder of the Faii House team. He has worked in photography since 2014 and in cinema since 2018.",
      "He has shot short films, documentaries and commercials in Jordan, the UAE, Saudi Arabia, Tunisia, Morocco and Mauritania, and works freelance on projects in Jordan and abroad.",
    ],
    awardsTitle: "Awards & selections",
    awards: [
      "Ezwitti: second prize, Al Jazeera Documentary Competition 2022",
      "Road safety film: first prize, Youth Category, Global Youth Coalition for Road Safety 2022",
      "Error 017: Best Film Award, Mentor Arabia",
      "Bakeer (director of photography with Yaman Azaizeh, editing and colour): official nomination, Arab Short Films category; official selection, AIU Kuwait International Film Festival",
    ],
  },
} as const;
