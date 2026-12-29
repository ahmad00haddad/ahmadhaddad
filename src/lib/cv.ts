// The CV as text, shown in the About popup and on /cv. Keep it in step with the PDFs in public/cv.
import type { ProfileLang } from "./profile";

type Entry = { title: string; when?: string; text?: string; work?: string };
type Cv = {
  name: string;
  role: string;
  available: string;
  profile: string;
  experience: Entry[];
  films: Entry[];
  mentions: string[];
  clients: string;
  repeatClients: string;
  skills: string[];
  gear: string;
  languages: string;
  education: string;
  numbers: { value: string; label: string }[];
};

/** `work` is the slug of the film's own page. */
export const CV: Record<ProfileLang, Cv> = {
  ar: {
    name: "أحمد حدّاد",
    role: "مدير تصوير (DOP) / مخرج ومصور سينمائي",
    available: "متاح للإعلانات والأفلام الوثائقية والقصيرة، داخل الأردن وخارجه.",
    profile:
      "مصور سينمائي ومخرج من إربد، الأردن، بخبرة تزيد عن 12 عاماً في السرد البصري. مدير تصوير لأفلام قصيرة حائزة على جوائز، ولحملات لصالح UN Women وUNICEF وUSAID وL’Occitane، وعمل في 6 دول. مؤسس فريق Faii House للإنتاج.",
    experience: [
      {
        title: "مؤسس ومدير إبداعي، Faii House",
        when: "يونيو 2024 – الآن",
        text: "بيت إنتاج مستقل للأفلام السينمائية والمحتوى التجاري.",
      },
      {
        title: "مدير تصوير، L’Occitane en Provence",
        when: "2025",
        text: "إنتاج كامل لحملة العلامة الفرنسية في دبي: تصوير وإضاءة وتوجيه بصري.",
        work: "loccitane-dubai",
      },
      {
        title: "مصور سينمائي مستقل، FOX Multimedia Services",
        when: "أكتوبر 2024 – مايو 2026",
        text: "تصوير سينمائي لإنتاجات متعددة الوسائط عبر صيغ ومنصات مختلفة.",
      },
      {
        title: "مصور سينمائي، خطوة للإنتاج الإعلامي",
        text: "برنامج «قلبي اطمأن»: تونس، المغرب، موريتانيا، الأردن، الإمارات.",
      },
      { title: "مصور، Graphite Studio", when: "2022 – 2023", text: "مهرجان ليوا الدولي، دبي." },
      { title: "مصور فيديو، MEA Productions", text: "محتوى تلفزيوني لبرنامج على قناة المملكة." },
    ],
    films: [
      {
        title: "بكير",
        when: "2024",
        text: "ترشيح رسمي في فئة الأفلام العربية القصيرة، واختيار رسمي في مهرجان AIU الكويت الدولي، ومسابقة «أرب مونيتور» لتمكين الشباب، لبنان.",
        work: "bakeer",
      },
      { title: "رحلة صورة", when: "2023", text: "فيلم وثائقي.", work: "a-pictures-journey" },
      {
        title: "السلامة المرورية",
        when: "2022",
        text: "الجائزة الأولى، فئة الشباب، التحالف العالمي للشباب للسلامة على الطرق.",
        work: "road-safety",
      },
      {
        title: "عزوتي",
        when: "2021",
        text: "الجائزة الثانية، مسابقة الجزيرة الوثائقية 2022.",
        work: "ezwitti",
      },
      { title: "هُنّ لِهُنّ", when: "2021", text: "فيلم قصير.", work: "hunna-lahunna" },
      {
        title: "خطأ 017",
        when: "2020",
        text: "أفضل فيلم من منتور العربية، وفائز في Plural+ ومهرجان United for Film Peace ومهرجان مراكش الدولي.",
        work: "error-017",
      },
      { title: "شِلن", when: "2019", text: "مشارك في مهرجان كرامة.", work: "shillin" },
    ],
    mentions: [
      "صورة منشورة في مجلة Shot، العدد 34 (2016).",
      "ضيف في التلفزيون الأردني، برنامج يوم جديد (2019).",
    ],
    clients:
      "UN Women · UNICEF · USAID · L’Occitane · Erasmus+ · Minecraft Education · أكاديمية الملكة رانيا لتدريب المعلمين · Kitco · وزارة الشباب",
    repeatClients: "Cannella · أطياب العبادلة · خان زيد · Astrolabe",
    skills: [
      "التصوير السينمائي وإدارة التصوير",
      "الإضاءة الإبداعية",
      "التلوين، DaVinci Resolve",
      "المونتاج، Adobe Premiere Pro",
      "الإعلانات ومحتوى العلامات",
      "الوثائقي والأفلام القصيرة",
    ],
    gear: "Freefly Ember · Nikon ZR · Sony FX3 · Canon · DJI · Atomos · Sennheiser · Godox · GVM",
    languages: "العربية · الإنجليزية",
    education: "بكالوريوس هندسة الحاسوب، جامعة اليرموك (2016 – 2022)",
    numbers: [
      { value: "12+", label: "سنة خبرة" },
      { value: "175+", label: "مشروع منجز" },
      { value: "100+", label: "علامة تجارية" },
      { value: "6", label: "دول" },
    ],
  },
  en: {
    name: "Ahmad Haddad",
    role: "Director of Photography (DOP) / Director & Cinematographer",
    available: "Available for commercials, documentaries and short films, in Jordan and worldwide.",
    profile:
      "Cinematographer and director based in Irbid, Jordan, with 12+ years in visual storytelling. DOP on award-winning short films and on campaigns for UN Women, UNICEF, USAID and L’Occitane, shooting across 6 countries. Founder of the Faii House production team.",
    experience: [
      {
        title: "Founder & Creative Director, Faii House",
        when: "June 2024 – Present",
        text: "Independent production house for cinematic films and commercial content.",
      },
      {
        title: "Cinematographer & DOP, L’Occitane en Provence",
        when: "2025",
        text: "Full production of a French brand campaign in Dubai: cinematography, lighting and visual direction.",
        work: "loccitane-dubai",
      },
      {
        title: "Freelance Cinematographer, FOX Multimedia Services",
        when: "Oct 2024 – May 2026",
        text: "Cinematography for multimedia productions across formats and platforms.",
      },
      {
        title: "Cinematographer, Khutwa Media Production",
        text: "Qalby Etmaan TV show: Tunisia, Morocco, Mauritania, Jordan, UAE.",
      },
      {
        title: "Photographer, Graphite Studio",
        when: "2022 – 2023",
        text: "Liwa International Festival, Dubai.",
      },
      {
        title: "Videographer, MEA Productions",
        text: "Television content for the Al-Mamlaka TV show.",
      },
    ],
    films: [
      {
        title: "Bakeer",
        when: "2024",
        text: "Official nomination, Arab Short Films category; official selection, AIU Kuwait International Film Festival; Arab Monitor Youth Empowerment Competition, Lebanon.",
        work: "bakeer",
      },
      {
        title: "A Picture’s Journey",
        when: "2023",
        text: "Documentary.",
        work: "a-pictures-journey",
      },
      {
        title: "Road Safety",
        when: "2022",
        text: "First prize, Youth Category, Global Youth Coalition for Road Safety.",
        work: "road-safety",
      },
      {
        title: "Ezwitti",
        when: "2021",
        text: "Second prize, Al Jazeera Documentary Competition 2022.",
        work: "ezwitti",
      },
      {
        title: "For Them (Hunna Lahunna)",
        when: "2021",
        text: "Short film.",
        work: "hunna-lahunna",
      },
      {
        title: "Error 017",
        when: "2020",
        text: "Best Film, Mentor Arabia; winner at Plural+ Youth Video Festival, United for Film Peace Festival and Marrakech International Film Festival.",
        work: "error-017",
      },
      { title: "Shillin", when: "2019", text: "Participant, Karama Festival.", work: "shillin" },
    ],
    mentions: [
      "Photograph published in Shot magazine #34 (2016).",
      "Featured on Jordan TV, Youm Jdeed (2019).",
    ],
    clients:
      "UN Women · UNICEF · USAID · L’Occitane · Erasmus+ · Minecraft Education · Queen Rania Teacher Academy · Kitco · Ministry of Youth",
    repeatClients: "Cannella · Atyab Alabadela · Khan Zaid · Astrolabe",
    skills: [
      "Cinematography & DOP",
      "Creative lighting",
      "Colour grading, DaVinci Resolve",
      "Editing, Adobe Premiere Pro",
      "Commercial ads & brand content",
      "Documentary & short film",
    ],
    gear: "Freefly Ember · Nikon ZR · Sony FX3 · Canon · DJI · Atomos · Sennheiser · Godox · GVM",
    languages: "Arabic · English",
    education: "B.Sc. Computer Engineering, Yarmouk University (2016 – 2022)",
    numbers: [
      { value: "12+", label: "years of experience" },
      { value: "175+", label: "projects delivered" },
      { value: "100+", label: "brands worked with" },
      { value: "6", label: "countries worked in" },
    ],
  },
};
