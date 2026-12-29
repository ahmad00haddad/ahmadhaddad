// Pages for people who search for a service, not for Ahmad's name.
import type { ProfileLang } from "./profile";

type Text = {
  /** Page title in search results. */
  metaTitle: string;
  description: string;
  title: string;
  intro: string[];
  includesTitle: string;
  includes: string[];
  factsTitle: string;
  facts: string[];
  cta: string;
};
type ServicePage = { slug: string; works: string[] } & Record<ProfileLang, Text>;

export const SERVICE_PAGES: ServicePage[] = [
  {
    slug: "director-of-photography-jordan",
    works: ["loccitane-dubai", "error-017", "arafa", "em-sherif-cafe-amman"],
    ar: {
      metaTitle: "مدير تصوير في الأردن (DOP) | أحمد حدّاد",
      description:
        "أحمد حدّاد، مدير تصوير سينمائي في الأردن للإعلانات والأفلام القصيرة والوثائقيات. كاميرا وإضاءة ولغة بصرية، مع أعمال في الأردن والإمارات والمغرب العربي.",
      title: "مدير تصوير في الأردن",
      intro: [
        "أستلم صورة المشروع من أول قراءة للنص حتى آخر لقطة: شكل الضوء، حركة الكاميرا، اختيار العدسة، وكيف تخدم كل لقطة القصة.",
        "أعمل مع المخرجين وشركات الإنتاج والوكالات في الإعلانات والأفلام القصيرة والوثائقيات، داخل الأردن وخارجه.",
      ],
      includesTitle: "ما الذي أقدمه",
      includes: [
        "معالجة بصرية ومراجع قبل التصوير",
        "إدارة التصوير والكاميرا والإضاءة في الموقع",
        "التصوير بعدسات أنامورفيك عندما يحتاجها المشروع",
        "متابعة اللون في DaVinci Resolve",
        "فريق كامل عبر Faii House للمشاريع الأكبر",
      ],
      factsTitle: "خبرة على الأرض",
      facts: [
        "مدير تصوير حملة L’Occitane en Provence في دبي، 2025",
        "مدير تصوير «عزوتي»، المركز الثاني في مسابقة الجزيرة الوثائقية 2022",
        "مدير تصوير «خطأ 017»، أفضل فيلم من منتور العربية",
        "كاميرات: Freefly Ember وNikon ZR وSony FX3",
      ],
      cta: "احكِ لي عن مشروعك",
    },
    en: {
      metaTitle: "Director of Photography in Jordan (DOP) | Ahmad Haddad",
      description:
        "Ahmad Haddad is a director of photography in Jordan for commercials, short films and documentaries: camera, lighting and visual language, with work in Jordan, the UAE and North Africa.",
      title: "Director of Photography in Jordan",
      intro: [
        "I take care of the image from the first read of the script to the last shot: the shape of the light, how the camera moves, which lens to use, and how each frame serves the story.",
        "I work with directors, production companies and agencies on commercials, short films and documentaries, in Jordan and abroad.",
      ],
      includesTitle: "What I bring",
      includes: [
        "Visual treatment and references before the shoot",
        "Cinematography, camera and lighting on set",
        "Anamorphic shooting when the project calls for it",
        "Colour follow-through in DaVinci Resolve",
        "A full crew through Faii House for larger productions",
      ],
      factsTitle: "Experience on set",
      facts: [
        "DOP on the L’Occitane en Provence campaign in Dubai, 2025",
        "DOP on Ezwitti, second prize at the Al Jazeera Documentary Competition 2022",
        "DOP on Error 017, Best Film, Mentor Arabia",
        "Cameras: Freefly Ember, Nikon ZR, Sony FX3",
      ],
      cta: "Tell me about your project",
    },
  },
  {
    slug: "documentary-filmmaker-jordan",
    works: ["men-can-un-women", "rajaa-usaid", "qrta-social-emotional-learning", "nas-irbid"],
    ar: {
      metaTitle: "تصوير وإخراج أفلام وثائقية في الأردن للمنظمات | أحمد حدّاد",
      description:
        "أفلام وثائقية قصيرة للمنظمات والمؤسسات في الأردن: قصص أثر ومقابلات وتوثيق مشاريع. من أعمال أحمد حدّاد: الرجال تقدر مع UN Women، ورجاء مع USAID.",
      title: "أفلام وثائقية للمنظمات في الأردن",
      intro: [
        "أصوّر أفلاماً قصيرة عن الناس الذين يصلهم مشروعكم: قصة شخص واحد، في بيته أو صفه أو مكان عمله، وبصوته هو.",
        "أصحاب القصص ليسوا ممثلين، لذلك أعمل بفريق صغير وهادئ، وأترك لهم الوقت ليحكوا براحتهم.",
      ],
      includesTitle: "أنواع الأفلام",
      includes: [
        "قصص أثر ونجاح للمستفيدين",
        "توثيق البرامج والتدريبات في الميدان",
        "أفلام قصيرة من الفعاليات والمؤتمرات",
        "سلاسل وثائقية قصيرة للمنصات",
        "نسخ بترجمة عربية وإنجليزية",
      ],
      factsTitle: "أعمال مشابهة",
      facts: [
        "«الرجال تقدر» مع UN Women عن مشاركة الرجل في البيت",
        "«رجاء» مع USAID عن مشروع منزلي",
        "فيلم التعلم الاجتماعي الانفعالي لأكاديمية الملكة رانيا لتدريب المعلمين",
        "«عزوتي»، المركز الثاني في مسابقة الجزيرة الوثائقية 2022، كمدير تصوير",
      ],
      cta: "احكِ لي عن القصة",
    },
    en: {
      metaTitle: "Documentary Filmmaker in Jordan for NGOs | Ahmad Haddad",
      description:
        "Short documentaries for NGOs and organisations in Jordan: impact stories, interviews and project coverage. Work includes Men Can with UN Women and Rajaa with USAID.",
      title: "Documentary Filmmaker in Jordan",
      intro: [
        "I film short documentaries about the people your project reaches: one person’s story, at home, in class or at work, in their own voice.",
        "The people in these films are not actors, so I work with a small, quiet crew and give them the time to talk at ease.",
      ],
      includesTitle: "Films I make",
      includes: [
        "Impact and success stories",
        "Coverage of programmes and training in the field",
        "Short films from events and conferences",
        "Short documentary series for online platforms",
        "Versions with Arabic and English subtitles",
      ],
      factsTitle: "Similar work",
      facts: [
        "Men Can with UN Women, about men sharing the work at home",
        "Rajaa with USAID, about a home business",
        "A film on social emotional learning for the Queen Rania Teacher Academy",
        "Ezwitti, second prize at the Al Jazeera Documentary Competition 2022, as DOP",
      ],
      cta: "Tell me about the story",
    },
  },
  {
    slug: "camera-operator-jordan",
    works: [
      "minecraft-education-documentary",
      "erasmus-plus",
      "bani-kinanah",
      "rituals-of-resistance",
    ],
    ar: {
      metaTitle: "مصور ثانٍ ومشغّل كاميرا في الأردن للإنتاجات الأجنبية | أحمد حدّاد",
      description:
        "مصور ثانٍ (Second Camera) ومشغّل كاميرا في الأردن للإنتاجات الأجنبية والعربية. أحمد حدّاد، خبرة في 6 دول ومعدات خاصة، بالعربية والإنجليزية.",
      title: "مصور ثانٍ ومشغّل كاميرا في الأردن",
      intro: [
        "فريقكم قادم إلى الأردن ويحتاج كاميرا ثانية؟ أنضم إلى مدير التصوير، ألتزم بشكل الصورة الذي اختاره، وأسلّم مادة تركب على مادته في المونتاج.",
        "أعمل مع الإنتاجات الأجنبية والعربية في الوثائقيات والبرامج والإعلانات والمقابلات.",
      ],
      includesTitle: "في موقع التصوير",
      includes: [
        "كاميرا ثانية للمقابلات والوثائقيات",
        "تشغيل كاميرا للإعلانات والبرامج",
        "لقطات تكميلية (B-roll) في المدن والمواقع",
        "مطابقة الإعدادات واللون مع الكاميرا الأولى",
        "معداتي الخاصة: Sony FX3 وNikon ZR، وخبرة على Freefly Ember",
      ],
      factsTitle: "لماذا أنا",
      facts: [
        "مصور برنامج «قلبي اطمأن» في تونس والمغرب وموريتانيا والأردن والإمارات",
        "محتوى تلفزيوني لبرنامج على قناة المملكة مع MEA Productions",
        "أتواصل بالعربية والإنجليزية",
        "مقيم في إربد وجاهز للسفر داخل الأردن وخارجه",
      ],
      cta: "أرسل لي مواعيد التصوير",
    },
    en: {
      metaTitle: "Second Camera & Camera Operator in Jordan | Ahmad Haddad",
      description:
        "Second camera and camera operator in Jordan for international and Arab productions. Ahmad Haddad: work in 6 countries, own equipment, Arabic and English.",
      title: "Second Camera & Camera Operator in Jordan",
      intro: [
        "Is your crew coming to Jordan and short of a second camera? I join your director of photography, hold to the look they have set, and deliver footage that cuts with theirs.",
        "I work with international and Arab productions on documentaries, TV shows, commercials and interviews.",
      ],
      includesTitle: "On set",
      includes: [
        "Second camera for interviews and documentaries",
        "Camera operating for commercials and TV",
        "B-roll in cities and on location",
        "Settings and colour matched to your A camera",
        "Own equipment: Sony FX3 and Nikon ZR, plus experience with the Freefly Ember",
      ],
      factsTitle: "Why me",
      facts: [
        "Cinematographer on the TV show Qalby Etmaan in Tunisia, Morocco, Mauritania, Jordan and the UAE",
        "Television content for Al-Mamlaka TV with MEA Productions",
        "I work in Arabic and English",
        "Based in Irbid and ready to travel in Jordan and abroad",
      ],
      cta: "Send me your shoot dates",
    },
  },
];

export function serviceBySlug(slug: string) {
  return SERVICE_PAGES.find((p) => p.slug === slug);
}
