// Text and videos for the work popup and the /work/<slug> pages, keyed by the work's id in the
// database. A work with no entry here keeps opening its own link, as before.
// Roles and credits come from the films' own credits: leave them out when they are not known.

export type WorkKind = "doc" | "short" | "ad" | "campaign" | "series";
type Both = { ar: string; en: string };

export type WorkVideo = {
  /** YouTube id, or the reel id when `facebook` is set. Its thumbnail is src/assets/video-thumbs/<id>.webp */
  id: string;
  facebook?: boolean;
  title?: Both;
  w: number;
  h: number;
  seconds: number;
  date: string;
};

export type WorkDetails = {
  slug: string;
  kind: WorkKind;
  year?: number;
  role?: Both;
  ar: { title: string; text: string[] };
  en: { title: string; text: string[] };
  credits?: { ar: string[]; en: string[] };
  videos: WorkVideo[];
  behance?: string;
  /** The project's own website. */
  link?: string;
};

export const KIND_LABEL: Record<WorkKind, Both> = {
  doc: { ar: "وثائقي", en: "Documentary" },
  short: { ar: "فيلم قصير", en: "Short film" },
  ad: { ar: "إعلان", en: "Commercial" },
  campaign: { ar: "حملة إعلانية", en: "Campaign" },
  series: { ar: "سلسلة وثائقية", en: "Documentary series" },
};

export const WORK_DETAILS: Record<string, WorkDetails> = {
  "3bead159-7cb8-4f2a-abc0-af91e7ab93d1": {
    slug: "arafa",
    kind: "ad",
    year: 2025,
    role: {
      ar: "تصوير",
      en: "Cinematography",
    },
    ar: {
      title: "مطعم عرفة",
      text: [
        "إعلان لمطعم عرفة صُوّر بعدسة أنامورفيك من Blazar Remus، وهي أول تجربة لأحمد حدّاد مع هذا النوع من العدسات. العدسة تعطي الصورة امتداداً أفقياً ولمعات ضوء تقرّب الإعلان من إحساس السينما.",
        "نُفّذ العمل مع فريق FOX Multimedia Services.",
      ],
    },
    en: {
      title: "Arafa Restaurant",
      text: [
        "A commercial for Arafa Restaurant shot on a Blazar Remus anamorphic lens, Ahmad Haddad’s first project with anamorphic glass. The lens gives the image a wider feel and the light flares that bring an ad closer to cinema.",
        "Made with the team at FOX Multimedia Services.",
      ],
    },
    credits: {
      ar: ["إنتاج: FOX Multimedia Services"],
      en: ["Production: FOX Multimedia Services"],
    },
    videos: [
      {
        id: "MyZ7SS4NJgI",
        w: 3824,
        h: 2160,
        seconds: 93,
        date: "2026-05-06",
      },
    ],
    behance: "https://www.behance.net/gallery/233502359/Arafa",
  },
  "f840766e-0224-4e25-a8c7-580c3cd70f8e": {
    slug: "minecraft-education-documentary",
    kind: "doc",
    role: { ar: "تصوير", en: "Cinematography" },
    ar: {
      title: "Minecraft Education: وثائقي عمّان",
      text: [
        "طلاب ومعلمون في عمّان يستخدمون Minecraft Education ليبنوا حلولاً لتحديات مدينتهم، مثل التصحر. يتابع الفيلم كيف يتحول اللعب إلى طريقة للتعلم والعمل الجماعي.",
        "وثائقي قصير عن التعليم والبيئة والابتكار لدى الطلاب، ضمن مشروع Community Jameel وC40.",
      ],
    },
    en: {
      title: "Minecraft Education Documentary, Amman",
      text: [
        "Students and teachers in Amman use Minecraft Education to build answers to their city’s problems, such as desertification. The film follows how play turns into learning and teamwork.",
        "A short documentary about education, the environment and student innovation, part of a Community Jameel and C40 project.",
      ],
    },
    videos: [
      {
        id: "5KeTt_RnPyY",
        w: 1920,
        h: 1080,
        seconds: 276,
        date: "2026-10-18",
      },
    ],
    behance: "https://www.behance.net/gallery/256292055/Minecraft-Education-Documentary",
  },
  "d9fd0e07-8ec7-40d4-88d7-1fef15721420": {
    slug: "men-can-un-women",
    kind: "doc",
    role: {
      ar: "مدير تصوير",
      en: "Director of photography",
    },
    ar: {
      title: "الرجال تقدر | UN Women",
      text: [
        "أزواج يتحدثون عن مشاركة الرجل في أعمال البيت ورعاية الأبناء، وكيف ساعد ذلك الزوجة على أن تكبر بعملها ومشروعها.",
        "وثائقي قصير لهيئة الأمم المتحدة للمرأة، صُوّر داخل بيوت العائلات وبأصواتهم.",
      ],
    },
    en: {
      title: "Men Can | UN Women",
      text: [
        "Couples talk about men sharing housework and childcare, and how that helped the women grow their work and their own projects.",
        "A short documentary for UN Women, filmed inside family homes and told in their own voices.",
      ],
    },
    videos: [
      {
        id: "araz16SHhU0",
        w: 1920,
        h: 1080,
        seconds: 381,
        date: "2026-11-09",
      },
    ],
    behance: "https://www.behance.net/gallery/256896647/-Men-Can",
  },
  "ab0f6316-b40b-4c00-b4e5-43ed2c01a40c": {
    slug: "erasmus-plus",
    kind: "doc",
    role: { ar: "إخراج وتصوير", en: "Director, cinematography" },
    ar: {
      title: "إيراسموس+ | Erasmus+",
      text: [
        "طلاب ومشرفون يروون كيف غيّر التبادل الدراسي شخصياتهم ولغتهم وفرصهم في العمل.",
        "فيلم قصير بأسلوب وثائقي من فعالية Erasmus+، صُوّر بكاميرا Nikon ZR.",
      ],
    },
    en: {
      title: "Erasmus+",
      text: [
        "Students and supervisors tell how an exchange programme changed their character, their language and their chances at work.",
        "A short documentary-style film from an Erasmus+ event, shot on the Nikon ZR.",
      ],
    },
    videos: [
      {
        id: "CW6Si9VzCug",
        w: 1920,
        h: 1080,
        seconds: 171,
        date: "2026-10-30",
      },
    ],
    behance: "https://www.behance.net/gallery/256801237/Erasmus-event",
  },
  "aee88551-6759-4ee1-8c67-8e972d2c024d": {
    slug: "astrolabe-matcha-campaign",
    kind: "campaign",
    year: 2026,
    role: {
      ar: "تصوير، إضاءة، مونتاج، تلوين",
      en: "Cinematography, lighting (gaffer), editing, colour",
    },
    ar: {
      title: "حملة ماتشا اسطرلاب",
      text: [
        "«ماتشتنا ماتشا، بس مش كثير ماتشا». حملة إعلانية من أربعة فيديوهات عمودية لمقهى اسطرلاب، مصممة للمشاهدة على الهاتف.",
      ],
    },
    en: {
      title: "Astrolabe Matcha Campaign",
      text: [
        "“Our matcha is matcha, but not too matcha.” A campaign of four vertical videos for Astrolabe Coffee House, made for the phone screen.",
      ],
    },
    videos: [
      {
        id: "1559863625019897",
        w: 9,
        h: 16,
        seconds: 74,
        date: "2026-08-18",
        facebook: true,
        title: {
          ar: "الفيديو الأول",
          en: "Video 1",
        },
      },
      {
        id: "1706782763917623",
        w: 9,
        h: 16,
        seconds: 55,
        date: "2026-08-23",
        facebook: true,
        title: {
          ar: "الفيديو الثاني",
          en: "Video 2",
        },
      },
      {
        id: "3464290420414789",
        w: 9,
        h: 16,
        seconds: 53,
        date: "2026-08-27",
        facebook: true,
        title: {
          ar: "الفيديو الثالث",
          en: "Video 3",
        },
      },
      {
        id: "1391025309691273",
        w: 9,
        h: 16,
        seconds: 37,
        date: "2026-08-14",
        facebook: true,
        title: {
          ar: "الفيديو الرابع",
          en: "Video 4",
        },
      },
    ],
    behance: "https://www.behance.net/gallery/254729309/Astrolabe-Matcha-Campaign",
  },
  "fe9163ec-33ff-4169-bd0b-aca10541907c": {
    slug: "nas-irbid",
    kind: "series",
    year: 2026,
    role: { ar: "إخراج وتصوير ومونتاج", en: "Director, cinematography, editing" },
    ar: {
      title: "ناس إربد",
      text: [
        "سلسلة وثائقية قصيرة عن أهل إربد، مهنهم وأماكنهم وذاكرتهم: خبّاز يشتغل على يديه منذ طفولته، عطارة مفتوحة منذ 1932، ومقهى يحفظ ذاكرة المدينة منذ 1941.",
        "كل حلقة شخص ومكان، بصوته ومن داخل محله.",
        "بدأت السلسلة بفكرة من بسمة الذينات، وهي من تقدّمها. نختار الضيوف معاً، ثم تجلس بسمة معهم وأقف أنا خلف الكاميرا، وبعدها أعود بالحكاية إلى المونتاج واللون.",
      ],
    },
    en: {
      title: "Nas Irbid (People of Irbid)",
      text: [
        "A short documentary series about the people of Irbid, their trades, places and memory: a baker who has worked by hand since childhood, a herbalist’s shop open since 1932, and a café that has kept the city’s stories since 1941.",
        "Each episode is one person and one place, in their own voice.",
        "The series began with an idea by Basma Althainat, who presents it. We choose the guests together; she sits with them while I stand behind the camera, then I take the story into the edit and the grade.",
      ],
    },
    videos: [
      {
        id: "CjnE2QtSJa0",
        w: 2160,
        h: 2560,
        seconds: 340,
        date: "2026-12-22",
        title: {
          ar: "كشك إربد الثقافي",
          en: "Irbid Cultural Kiosk",
        },
      },
      {
        id: "KYhOjJrzCkI",
        w: 1440,
        h: 1828,
        seconds: 198,
        date: "2026-05-02",
        title: {
          ar: "العطار دركل",
          en: "Darkal the Herbalist",
        },
      },
      {
        id: "jBTSEPj5GyI",
        w: 1440,
        h: 1828,
        seconds: 155,
        date: "2026-05-13",
        title: {
          ar: "مخبز سركيس",
          en: "Sarkis Bakery",
        },
      },
      {
        id: "rmWhFLqr6t8",
        w: 1440,
        h: 1828,
        seconds: 157,
        date: "2026-05-13",
        title: {
          ar: "قدري والتمر الهندي",
          en: "Qadri and Tamarind",
        },
      },
      {
        id: "DoFWU_wXoQs",
        w: 1080,
        h: 1280,
        seconds: 179,
        date: "2026-05-20",
        title: {
          ar: "كشك الزرعيني",
          en: "Al-Zar’ini Kiosk",
        },
      },
      {
        id: "4yKOrO7fLJs",
        w: 1080,
        h: 1280,
        seconds: 177,
        date: "2026-05-23",
        title: {
          ar: "الشبار، تحف وتراث",
          en: "Al-Shabbar Antiques",
        },
      },
      {
        id: "z9fOcExmjl4",
        w: 1080,
        h: 1280,
        seconds: 144,
        date: "2026-06-02",
        title: {
          ar: "شارع السينما",
          en: "Cinema Street",
        },
      },
      {
        id: "oQEB_p50CXA",
        w: 1080,
        h: 1280,
        seconds: 122,
        date: "2026-07-20",
        title: {
          ar: "مقهى الكمال",
          en: "Al-Kamal Café",
        },
      },
      {
        id: "S70efx54A6E",
        w: 1080,
        h: 1280,
        seconds: 104,
        date: "2026-07-21",
        title: {
          ar: "إبراهيم أبو شتية",
          en: "Ibrahim Abu Shtayyeh",
        },
      },
      {
        id: "Mx9ut2vL5R0",
        w: 1080,
        h: 1280,
        seconds: 173,
        date: "2026-07-22",
        title: {
          ar: "أبو ملحم وديوان التل",
          en: "Abu Melhem and the Tal Diwan",
        },
      },
      {
        id: "zgpJlRXTZ4o",
        w: 2160,
        h: 2742,
        seconds: 120,
        date: "2026-05-02",
        title: {
          ar: "أم محمد المصرية",
          en: "Um Mohammad from Egypt",
        },
      },
      {
        id: "QRGgfJS4LWs",
        w: 1080,
        h: 1370,
        seconds: 88,
        date: "2026-05-02",
        title: {
          ar: "الدحنون",
          en: "Poppies",
        },
      },
      {
        id: "m9JwqHfYGmw",
        w: 1440,
        h: 1828,
        seconds: 126,
        date: "2026-05-02",
        title: {
          ar: "الدلقموني",
          en: "Al-Dalqamouni",
        },
      },
    ],
    behance: "https://www.behance.net/gallery/249073285/_",
    link: "https://nas-irbid.com",
  },
  "8d25a4eb-4426-4280-948a-0a141e1d9c1d": {
    slug: "dar-al-salwa",
    kind: "campaign",
    year: 2026,
    role: { ar: "مشاركة في الإخراج، تصوير", en: "Co-director, cinematography" },
    ar: {
      title: "دار السلوى | أنا الطفل العربي",
      text: [
        "سلسلة إعلانات لكتاب «أنا الطفل العربي» من دار السلوى. أب وابنته يقلّبان الصفحات معاً، والكتاب يصبح لعبة ووقتاً مشتركاً.",
      ],
    },
    en: {
      title: "Dar Al-Salwa | I Am the Arab Child",
      text: [
        "A series of ads for the children’s book “I Am the Arab Child” from Dar Al-Salwa. A father and daughter turn the pages together, and the book becomes play and shared time.",
      ],
    },
    videos: [
      {
        id: "iHOdxlg5nrw",
        w: 3840,
        h: 2160,
        seconds: 58,
        date: "2026-08-12",
        title: {
          ar: "الإعلان الرئيسي",
          en: "Main film",
        },
      },
      {
        id: "gqxd2IZY-aU",
        w: 3840,
        h: 2160,
        seconds: 53,
        date: "2026-10-18",
        title: {
          ar: "الجزء الأول",
          en: "Part one",
        },
      },
      {
        id: "ABMrof6X5NU",
        w: 3840,
        h: 2160,
        seconds: 53,
        date: "2026-10-18",
        title: {
          ar: "الجزء الثاني",
          en: "Part two",
        },
      },
      {
        id: "eyyCjeWTdFo",
        w: 3840,
        h: 2160,
        seconds: 50,
        date: "2026-10-18",
        title: {
          ar: "الجزء الثالث",
          en: "Part three",
        },
      },
      {
        id: "mfR2SOJra-M",
        w: 1920,
        h: 1080,
        seconds: 51,
        date: "2026-10-18",
        title: {
          ar: "الجزء الرابع",
          en: "Part four",
        },
      },
    ],
    behance: "https://www.behance.net/gallery/252096055/_",
  },
  "317c5780-d2aa-45d3-bbbf-5901d75e6be2": {
    slug: "astrolabe-workers-day",
    kind: "ad",
    year: 2026,
    role: {
      ar: "إخراج وتصوير وتنفيذ العمل كاملاً",
      en: "Director, cinematography and full production",
    },
    ar: {
      title: "يوم العمال | اسطرلاب",
      text: [
        "فريق اسطرلاب يتحدث عن دور الباريستا في تجربة الزبون، تكريماً لهم في يوم العمال.",
        "صُوّر بعدسة أنامورفيك Blazar Remus.",
      ],
    },
    en: {
      title: "International Workers’ Day | Astrolabe",
      text: [
        "The team at Astrolabe talks about what the barista brings to every customer’s visit, a tribute to them on Workers’ Day.",
        "Shot on a Blazar Remus anamorphic lens.",
      ],
    },
    videos: [
      {
        id: "fhkoZXOlETQ",
        w: 1912,
        h: 1080,
        seconds: 95,
        date: "2026-05-02",
      },
    ],
    behance: "https://www.behance.net/gallery/248490425/_",
  },
  "4e39664f-ef9a-41a5-afed-88108c02f72f": {
    slug: "loccitane-dubai",
    kind: "ad",
    year: 2025,
    role: {
      ar: "مدير تصوير وإضاءة",
      en: "Director of photography, lighting",
    },
    ar: {
      title: "لوكسيتان | دبي",
      text: [
        "حملة صندوق رمضان للعلامة الفرنسية L’Occitane en Provence، صُوّرت في دبي مع الفنانة مريم عباس. ألوان دافئة وتفاصيل قريبة تجمع بروفانس وأجواء رمضان.",
      ],
    },
    en: {
      title: "L’Occitane en Provence | Dubai",
      text: [
        "A Ramadan box campaign for the French brand L’Occitane en Provence, filmed in Dubai with artist Mariam Abbas. Warm colour and close details bring Provence and Ramadan together.",
      ],
    },
    credits: {
      ar: ["إخراج: ‎@judesaf", "الفنانة: مريم عباس"],
      en: ["Director: @judesaf", "Artist: Mariam Abbas"],
    },
    videos: [
      {
        id: "ttVUCfCOiGA",
        w: 3824,
        h: 2160,
        seconds: 60,
        date: "2026-05-02",
        title: {
          ar: "الفيلم",
          en: "The film",
        },
      },
      {
        id: "-w8sdnndgfU",
        w: 1440,
        h: 1080,
        seconds: 15,
        date: "2026-12-19",
        title: {
          ar: "لقطات من الحملة",
          en: "Campaign frames",
        },
      },
    ],
    behance: "https://www.behance.net/gallery/239420949/loccitane",
  },
  "5af84473-a517-4687-992a-315f54b07f71": {
    slug: "ehsan-haddad-documentary",
    kind: "doc",
    year: 2026,
    role: { ar: "تصوير", en: "Cinematography" },
    ar: {
      title: "وثائقي إحسان حدّاد",
      text: ["بورتريه وثائقي لإحسان حدّاد، بين حديثه أمام الكاميرا ولقطات من الملاعب."],
    },
    en: {
      title: "Ehsan Haddad Documentary",
      text: [
        "A documentary portrait of Ehsan Haddad, moving between his own words to camera and footage from the football pitch.",
      ],
    },
    videos: [
      {
        id: "FOOcUFlYr-8",
        w: 3840,
        h: 2160,
        seconds: 454,
        date: "2026-10-30",
      },
    ],
    behance: "https://www.behance.net/gallery/251521863/Ehsan-Haddad-Documentary",
  },
  "9399a88b-72a8-44e2-bc8f-31312f8a5e32": {
    slug: "ezwitti",
    kind: "doc",
    year: 2021,
    role: {
      ar: "مدير تصوير",
      en: "Director of photography",
    },
    ar: {
      title: "عزوتي",
      text: [
        "وثائقي عن «عزوتي»، مطعم غير ربحي يطعم من لا يملك ثمن وجبته ويقوم على المتطوعين.",
        "حصل على المركز الثاني في مسابقة الجزيرة الوثائقية 2022.",
      ],
    },
    en: {
      title: "Ezwitti",
      text: [
        "A documentary about Ezwitti, a non-profit restaurant run with volunteers that feeds people who cannot pay for a meal.",
        "Second prize, Al Jazeera Documentary Competition 2022.",
      ],
    },
    videos: [
      {
        id: "zveion9j2OM",
        w: 1920,
        h: 850,
        seconds: 318,
        date: "2022-04-07",
      },
    ],
    behance: "https://www.behance.net/gallery/131010035/-Ezwitti",
  },
  "ec24a3a1-a7ae-4f81-96db-ec070eb06674": {
    slug: "do-you-remember-me",
    kind: "short",
    year: 2025,
    role: { ar: "تصوير", en: "Cinematography" },
    ar: {
      title: "بتتذكرني؟",
      text: [
        "فيلم قصير صنعه أحمد حدّاد بفريق صغير جداً: صديق يحمل المعدات وينظم الفوضى، ومجموعة طلاب.",
        "يكتب عنه: «السينما لا تعني الضوء الغالي ولا الكاميرا الكبيرة، بل أن تحكي شيئاً حقيقياً». صُوّر بعدسة أنامورفيك Blazar Remus.",
      ],
    },
    en: {
      title: "Do You Remember Me?",
      text: [
        "A short film Ahmad Haddad made with a very small team: one friend carrying the gear and keeping order, and a group of students.",
        "He wrote about it: “Cinema is not expensive light or a big camera. It is telling something real.” Shot on a Blazar Remus anamorphic lens.",
      ],
    },
    videos: [
      {
        id: "JiEbiLzkIb8",
        w: 3840,
        h: 1442,
        seconds: 335,
        date: "2025-09-10",
      },
    ],
    behance: "https://www.behance.net/gallery/225987725/_",
  },
  "86d07e9c-1a23-42a2-9e38-59c4ff27849d": {
    slug: "duroub-school",
    kind: "ad",
    year: 2025,
    role: { ar: "إخراج وتصوير", en: "Director, cinematography" },
    ar: {
      title: "مدرسة دروب",
      text: ["إعلان لمدرسة دروب من داخل الصفوف: أطفال يجرّبون ويرسمون ويلوّنون بأيديهم."],
    },
    en: {
      title: "Duroub School",
      text: [
        "A film for Duroub School from inside its classrooms: children experimenting, drawing and painting with their hands.",
      ],
    },
    videos: [
      {
        id: "UITYlvFkL2I",
        w: 3824,
        h: 2160,
        seconds: 79,
        date: "2025-11-20",
      },
    ],
    behance: "https://www.behance.net/gallery/237148893/Duroub-School",
  },
  "83d81e7f-4c56-41ca-bca7-3db720f559e1": {
    slug: "bakeer",
    kind: "short",
    year: 2024,
    role: {
      ar: "إدارة التصوير مع يمان عزايزة، مونتاج، تلوين",
      en: "Director of photography with Yaman Azaizeh, editing, colour",
    },
    ar: {
      title: "بكير",
      text: [
        "فيلم قصير من كتابة وإخراج إيثار خطاطبة، ومن إنتاج شركة نعماني للإنتاج الفني.",
        "ترشيح رسمي في فئة الأفلام العربية القصيرة، واختيار رسمي في مهرجان AIU السينمائي الدولي في الكويت، ومشاركة في مسابقة «أرب مونيتور» لتمكين الشباب في لبنان.",
      ],
    },
    en: {
      title: "Bakeer (Early)",
      text: [
        "A short film written and directed by Ithar Khatatbeh and produced by Noamani Art Production.",
        "Official nomination in the Arab Short Films category, official selection at the AIU Kuwait International Film Festival, and part of the Arab Monitor Youth Empowerment Competition in Lebanon.",
      ],
    },
    credits: {
      ar: [
        "كتابة وإخراج: إيثار خطاطبة",
        "إدارة التصوير: يمان عزايزة، أحمد حدّاد",
        "إنتاج: نعماني للإنتاج الفني",
        "تنفيذ: Faii House بالتعاون مع موج ستوديو",
      ],
      en: [
        "Written and directed by Ithar Khatatbeh",
        "Directors of photography: Yaman Azaizeh, Ahmad Haddad",
        "Production: Noamani Art Production",
        "Executed by Faii House with Mouj Studio",
      ],
    },
    videos: [
      {
        id: "EjIDaRi7Uz8",
        w: 3840,
        h: 1634,
        seconds: 697,
        date: "2024-06-20",
        title: {
          ar: "الفيلم",
          en: "The film",
        },
      },
      {
        id: "gZaT-m-oBfw",
        w: 3840,
        h: 1634,
        seconds: 25,
        date: "2024-11-10",
        title: {
          ar: "التشويقة",
          en: "Teaser",
        },
      },
    ],
    behance: "https://www.behance.net/gallery/201461427/_",
  },
  "1a41cb9c-41a6-43ad-a98f-11e4d7348d5a": {
    slug: "weflowers-perfume",
    kind: "ad",
    year: 2023,
    role: { ar: "مشاركة في الإخراج، تصوير", en: "Co-director, cinematography" },
    ar: {
      title: "WeFlowers | عطور",
      text: ["إعلان لعطور WeFlowers يتنقل بين شخصيات وأماكن وأوقات مختلفة من اليوم."],
    },
    en: {
      title: "WeFlowers Perfume",
      text: [
        "A commercial for WeFlowers perfumes that moves between different people, places and times of day.",
      ],
    },
    videos: [
      {
        id: "MT4MJ8pi_Iw",
        w: 3840,
        h: 2160,
        seconds: 49,
        date: "2023-09-08",
      },
    ],
    behance: "https://www.behance.net/gallery/172873553/WeFlowers-Women-Perfume",
  },
  "bb011dcc-6838-4fdb-a561-727e91e35f72": {
    slug: "rajaa-usaid",
    kind: "doc",
    year: 2024,
    role: {
      ar: "مدير تصوير",
      en: "Director of photography",
    },
    ar: {
      title: "رجاء | USAID",
      text: [
        "رجاء تصنع الكيك من بيتها. يروي الفيلم كيف غيّر برنامج لريادة الأعمال والإدارة المالية طريقتها في إدارة مشروعها.",
        "وثائقي قصير عن المشاريع المنزلية وتمكين المرأة، مع ترجمة وإشارة.",
      ],
    },
    en: {
      title: "Rajaa | USAID",
      text: [
        "Rajaa bakes cakes from home. The film tells how a programme in entrepreneurship and financial management changed the way she runs her business.",
        "A short documentary about home businesses and women’s livelihoods, with subtitles and sign language.",
      ],
    },
    credits: {
      ar: ["إنتاج: Faii House"],
      en: ["Production: Faii House"],
    },
    videos: [
      {
        id: "KO_VbI2QPMo",
        w: 1920,
        h: 1080,
        seconds: 239,
        date: "2024-12-01",
      },
    ],
    behance: "https://www.behance.net/gallery/206048153/Rajaa-USAID",
  },
  "9c181688-42e4-46cb-8a5e-1ee9aec449f0": {
    slug: "duroub-with-alma",
    kind: "ad",
    year: 2026,
    role: { ar: "إخراج وتصوير", en: "Director, cinematography" },
    ar: {
      title: "دروب مع ألما",
      text: ["إعلان لمدرسة دروب بنسخة المخرج، ترافق فيه الكاميرا ألما وزملاءها داخل المدرسة."],
    },
    en: {
      title: "Duroub With Alma",
      text: [
        "A film for Duroub School, shown here as the director’s cut. The camera goes with Alma and her classmates through the school.",
      ],
    },
    videos: [
      {
        id: "A4HOwUhtqRA",
        w: 3840,
        h: 2160,
        seconds: 110,
        date: "2026-02-17",
      },
    ],
    behance: "https://www.behance.net/gallery/242646259/Duroub-With-Alma",
  },
  "6d036f94-28bb-4b29-b7ae-a271ab993cbd": {
    slug: "one-thousand-and-one-secrets",
    kind: "campaign",
    year: 2026,
    role: { ar: "تصوير", en: "Cinematography" },
    ar: {
      title: "ألف سر وسر | سر الدواء",
      text: [
        "حملة رمضانية لصيدليات سر الدواء بروح ألف ليلة وليلة: أزياء وديكور من الحكايات، ونصيحة صحية في كل حلقة.",
        "12 فيديو عمودياً، من السكري والسحور إلى العناية بالبشرة.",
      ],
    },
    en: {
      title: "One Thousand and One Secrets | Sir Al-Dawaa",
      text: [
        "A Ramadan campaign for Sir Al-Dawaa pharmacies in the spirit of One Thousand and One Nights: storybook costumes and sets, with one piece of health advice in each episode.",
        "Twelve vertical videos, from diabetes and suhoor to skin care.",
      ],
    },
    videos: [
      {
        id: "NeBhgqdl81k",
        w: 1080,
        h: 1920,
        seconds: 9,
        date: "2026-11-15",
        title: {
          ar: "التشويقة",
          en: "Teaser",
        },
      },
      {
        id: "iWLVfDzaIyM",
        w: 1080,
        h: 1920,
        seconds: 23,
        date: "2026-11-15",
        title: {
          ar: "الفيديو التعريفي",
          en: "Introduction",
        },
      },
      {
        id: "rhum-RdBXJ0",
        w: 1080,
        h: 1920,
        seconds: 38,
        date: "2026-11-15",
        title: {
          ar: "فرشاة الأسنان",
          en: "The toothbrush",
        },
      },
      {
        id: "_wPt_ICYgp0",
        w: 1080,
        h: 1920,
        seconds: 66,
        date: "2026-11-15",
        title: {
          ar: "أفضل وقت للدواء",
          en: "The best time",
        },
      },
      {
        id: "x4pfpJ_MsGs",
        w: 1080,
        h: 1920,
        seconds: 75,
        date: "2026-11-15",
        title: {
          ar: "السكري",
          en: "Diabetes",
        },
      },
      {
        id: "uljBTLI5Gcs",
        w: 1080,
        h: 1920,
        seconds: 103,
        date: "2026-11-15",
        title: {
          ar: "الصداع والسحور",
          en: "Headache and suhoor",
        },
      },
      {
        id: "ASgc9zi8xVU",
        w: 1080,
        h: 1920,
        seconds: 47,
        date: "2026-11-15",
        title: {
          ar: "العناية بالبشرة",
          en: "Skin care",
        },
      },
      {
        id: "k0_LEW0wqmk",
        w: 1080,
        h: 1920,
        seconds: 53,
        date: "2026-11-15",
        title: {
          ar: "القولون العصبي",
          en: "Irritable bowel",
        },
      },
      {
        id: "YVJfDhDfwxU",
        w: 1080,
        h: 1920,
        seconds: 60,
        date: "2026-11-15",
        title: {
          ar: "الوزن الزائد",
          en: "Extra weight",
        },
      },
      {
        id: "XL2vxXL6JPI",
        w: 1080,
        h: 1920,
        seconds: 63,
        date: "2026-11-15",
        title: {
          ar: "آلام الظهر",
          en: "Back pain",
        },
      },
      {
        id: "XWvhnQibB18",
        w: 1080,
        h: 1920,
        seconds: 50,
        date: "2026-11-15",
        title: {
          ar: "الحساسية",
          en: "Allergies",
        },
      },
      {
        id: "mAV7JDvZ4h0",
        w: 1080,
        h: 1920,
        seconds: 63,
        date: "2026-11-15",
        title: {
          ar: "منظم الأدوية",
          en: "The pill organiser",
        },
      },
    ],
    behance: "https://www.behance.net/gallery/243985595/_",
  },
  "7dcf4c5c-1c88-448f-9c74-5f2493096457": {
    slug: "qrta-social-emotional-learning",
    kind: "doc",
    year: 2025,
    role: {
      ar: "مشاركة في الإخراج، تصوير، مونتاج، تلوين",
      en: "Co-director, cinematography, editing, colour",
    },
    ar: {
      title: "أكاديمية الملكة رانيا | التعلم الاجتماعي الانفعالي",
      text: [
        "فيلم عن دمج التعلم الاجتماعي الانفعالي في المدارس: تدريب المعلمين والمدراء والمرشدين، وأثره على الطلاب داخل الصف.",
        "لصالح أكاديمية الملكة رانيا لتدريب المعلمين (QRTA)، من إنتاج Azrar Media.",
      ],
    },
    en: {
      title: "QRTA | Social Emotional Learning",
      text: [
        "A film about bringing social and emotional learning into schools: training teachers, principals and counsellors, and what it changes for students in class.",
        "For the Queen Rania Teacher Academy (QRTA), produced by Azrar Media.",
      ],
    },
    credits: {
      ar: ["إنتاج: Azrar Media"],
      en: ["Production: Azrar Media"],
    },
    videos: [
      {
        id: "ZVtNxninNBI",
        w: 3840,
        h: 2160,
        seconds: 296,
        date: "2025-09-10",
      },
    ],
    behance: "https://www.behance.net/gallery/226584981/QRTA",
  },
  "3021e5ec-e06d-41f2-b3de-dcd43063fc24": {
    slug: "khan-zaid-year-end",
    kind: "ad",
    year: 2024,
    role: { ar: "مشاركة في الإخراج، تصوير", en: "Co-director, cinematography" },
    ar: {
      title: "خان زيد | إعلان نهاية السنة",
      text: ["إعلان نهاية السنة لخان زيد، مبني على لحظات صغيرة بين العائلة والأصدقاء."],
    },
    en: {
      title: "Khan Zaid | Year-End Film",
      text: [
        "A year-end commercial for Khan Zaid, built on small moments between family and friends.",
      ],
    },
    credits: {
      ar: ["إنتاج: Faii House"],
      en: ["Production: Faii House"],
    },
    videos: [
      {
        id: "kwISmUPPk0Y",
        w: 1920,
        h: 1080,
        seconds: 63,
        date: "2025-01-18",
      },
    ],
    behance: "https://www.behance.net/gallery/215468403/KhanZaid-",
  },
  "e47a47d9-15fb-46fb-b2d7-39737276b720": {
    slug: "khan-zaid-ramadan-2025",
    kind: "ad",
    year: 2025,
    role: { ar: "مشاركة في الإخراج، تصوير", en: "Co-director, cinematography" },
    ar: {
      title: "خان زيد | رمضان 2025",
      text: ["إعلان رمضان 2025 لخان زيد: زينة الشهر ولمّة العائلة."],
    },
    en: {
      title: "Khan Zaid | Ramadan 2025",
      text: [
        "Khan Zaid’s Ramadan 2025 commercial: the decorations of the month and family gathered together.",
      ],
    },
    videos: [
      {
        id: "_ENRw_Q1pJY",
        w: 3840,
        h: 2160,
        seconds: 50,
        date: "2025-03-05",
      },
    ],
    behance: "https://www.behance.net/gallery/220753233/khanzaid-Ramadan-2025",
  },
  "035f4c0b-694f-4877-bb48-4b6f07a2cbba": {
    slug: "em-sherif-cafe-amman",
    kind: "ad",
    year: 2024,
    role: { ar: "مشاركة في الإخراج، تصوير", en: "Co-director, cinematography" },
    ar: {
      title: "إم شريف كافيه | عمّان",
      text: [
        "إعلان لإم شريف كافيه في عمّان عن المطبخ اللبناني الراقي، من يد الشيف في المطبخ إلى الطبق على الطاولة.",
      ],
    },
    en: {
      title: "Em Sherif Café | Amman",
      text: [
        "A commercial for Em Sherif Café in Amman about refined Lebanese cuisine, from the chef’s hands in the kitchen to the plate on the table.",
      ],
    },
    credits: {
      ar: ["إنتاج: Faii House"],
      en: ["Production: Faii House"],
    },
    videos: [
      {
        id: "7U3uShK523I",
        w: 3840,
        h: 2160,
        seconds: 51,
        date: "2024-11-10",
        title: {
          ar: "الإعلان",
          en: "The commercial",
        },
      },
      {
        id: "IIdFA1vlpio",
        w: 3840,
        h: 2160,
        seconds: 57,
        date: "2024-09-01",
        title: {
          ar: "الكواليس",
          en: "Behind the scenes",
        },
      },
    ],
    behance: "https://www.behance.net/gallery/206884241/Em-Sherif-Cafe-Amman",
  },
  "0726e43e-ff79-45cb-87d5-67c84daf3e64": {
    slug: "the-prisoner",
    kind: "short",
    role: { ar: "تصوير", en: "Cinematography" },
    ar: {
      title: "الأسير",
      text: ["فيلم درامي قصير من إخراج حمزة بني مصطفى، يعتمد على الوجوه والظل داخل مكان مغلق."],
    },
    en: {
      title: "The Prisoner",
      text: [
        "A short drama directed by Hamza Bani Mustafa, told through faces and shadow in a closed space.",
      ],
    },
    credits: {
      ar: ["إخراج: حمزة بني مصطفى"],
      en: ["Director: Hamza Bani Mustafa"],
    },
    videos: [
      {
        id: "JS5HS3gtnVE",
        w: 3840,
        h: 1634,
        seconds: 552,
        date: "2024-11-10",
      },
    ],
    behance: "https://www.behance.net/gallery/190660973/_",
  },
  "f45066c8-4549-4dff-ae9f-a55ca595fdf0": {
    slug: "a-pictures-journey",
    kind: "doc",
    year: 2023,
    role: {
      ar: "مدير تصوير",
      en: "Director of photography",
    },
    ar: {
      title: "رحلة صورة",
      text: [
        "وثائقي عن محمد المصري، مصور معماري وأول عربي يفوز بالمركز الأول في فئة العمارة ضمن جوائز سيينا الدولية للتصوير.",
      ],
    },
    en: {
      title: "A Picture’s Journey",
      text: [
        "A documentary about Muhammad Almasri, an architectural photographer and the first Arab to win first place in the architecture category at the Siena International Photo Awards.",
      ],
    },
    credits: {
      ar: ["مع: أسيل أبو دواس"],
      en: ["With: Aseel Abo Dawas"],
    },
    videos: [
      {
        id: "pKE_ubAogx8",
        w: 3840,
        h: 1634,
        seconds: 1148,
        date: "2024-12-26",
      },
    ],
    behance: "https://www.behance.net/gallery/173895049/_",
  },
  "971b76c2-cc34-4871-b204-ea5d4dfc9f70": {
    slug: "mothers-day-tabarak",
    kind: "ad",
    year: 2024,
    role: {
      ar: "مخرج",
      en: "Director",
    },
    ar: {
      title: "عيد الأم | مجوهرات تبارك الرحمن",
      text: ["إعلان عيد الأم لمجوهرات تبارك الرحمن، عن لحظة دافئة بين أم وابنتها."],
    },
    en: {
      title: "Mother’s Day | Tabarak Al-Rahman Jewellery",
      text: [
        "A Mother’s Day commercial for Tabarak Al-Rahman Jewellery, about a warm moment between a mother and her daughter.",
      ],
    },
    credits: {
      ar: ["تصوير: يمان عزايزة، جهاد وجيه"],
      en: ["Videographers: Yaman Azaizeh, Jehad Wajeeh"],
    },
    videos: [
      {
        id: "vHb7Y-IsYhE",
        w: 3840,
        h: 2160,
        seconds: 26,
        date: "2024-03-15",
        title: {
          ar: "الإعلان",
          en: "The commercial",
        },
      },
      {
        id: "Zo2bcA5WmhU",
        w: 3840,
        h: 2160,
        seconds: 15,
        date: "2024-03-12",
        title: {
          ar: "نسخة 15 ثانية",
          en: "15-second version",
        },
      },
    ],
    behance: "https://www.behance.net/gallery/193736153/Mothers-Day-Tabarak-Al-Rahman-Jewellery",
  },
  "3705bb81-1811-4420-9ddd-1d4d6faea9db": {
    slug: "77-years-of-medicine",
    kind: "ad",
    year: 2024,
    role: { ar: "تصوير", en: "Cinematography" },
    ar: {
      title: "77 عاماً من الدواء",
      text: [
        "فيلم إعلاني لسر الدواء عن 77 عاماً في مهنة الصيدلة.",
        "من إنتاج FOX Multimedia Services.",
      ],
    },
    en: {
      title: "77 Years of Medicine",
      text: [
        "A brand film for Sir Al-Dawaa about 77 years in pharmacy.",
        "Produced by FOX Multimedia Services.",
      ],
    },
    credits: {
      ar: ["إنتاج: FOX Multimedia Services"],
      en: ["Production: FOX Multimedia Services"],
    },
    videos: [
      {
        id: "Bw8ZFQa5a_k",
        w: 3840,
        h: 2160,
        seconds: 146,
        date: "2024-12-22",
      },
    ],
    behance: "https://www.behance.net/gallery/214879873/_",
  },
  "6187f0cd-ce4a-43e1-96fb-2cf585c17a1b": {
    slug: "i-am-omar",
    kind: "short",
    role: { ar: "تصوير", en: "Cinematography" },
    ar: {
      title: "أنا عمر",
      text: ["فيلم قصير من إخراج آية الطيطي."],
    },
    en: {
      title: "I Am Omar",
      text: ["A short film directed by Aya Al-Titi."],
    },
    credits: {
      ar: ["إخراج: آية الطيطي"],
      en: ["Director: Aya Al-Titi"],
    },
    videos: [
      {
        id: "GvCkyvUBN1A",
        w: 3840,
        h: 1634,
        seconds: 577,
        date: "2024-12-26",
      },
    ],
    behance: "https://www.behance.net/gallery/189485833/_",
  },
  "03b9ca8b-504d-4477-acae-db4bea13cb47": {
    slug: "bani-kinanah",
    kind: "doc",
    year: 2023,
    role: {
      ar: "مساعدة في الإخراج، تصوير، تلوين",
      en: "Assistant director, cinematography, colour",
    },
    ar: {
      title: "بني كنانة، جديلة حوران",
      text: [
        "وثائقي عن السياحة في لواء بني كنانة شمال إربد: متحف البيت الريفي، وشلالات خرجا، وأمل الأهالي بأن تأخذ المنطقة مكانها.",
      ],
    },
    en: {
      title: "Bani Kinanah, Braid of Hauran",
      text: [
        "A documentary about tourism in Bani Kinanah, north of Irbid: the rural house museum, the Kharja waterfalls, and local hopes for the area.",
      ],
    },
    videos: [
      {
        id: "HRVnMhSDkNk",
        w: 3840,
        h: 2160,
        seconds: 844,
        date: "2024-12-26",
      },
    ],
    behance: "https://www.behance.net/gallery/179156911/_",
  },
  "43dd2a4b-24e2-424a-b3b2-f857f54f47ae": {
    slug: "hunna-lahunna",
    kind: "short",
    year: 2021,
    role: {
      ar: "مدير تصوير",
      en: "Director of photography",
    },
    ar: {
      title: "هُنَّ لِهُنّ",
      text: [
        "«مهما اتسعت المسافة، وكبرت فينا اللحظة مع المطر واختفاء الشمس… هُنّ لِهُنّ». فيلم قصير عن نساء يسندن بعضهن.",
      ],
    },
    en: {
      title: "For Them (Hunna Lahunna)",
      text: [
        "“However wide the distance, however the moment grows in us with the rain and the vanishing sun, they are there for each other.” A short film about women who support one another.",
      ],
    },
    videos: [
      {
        id: "LpX2K0gaBeU",
        w: 3840,
        h: 1606,
        seconds: 380,
        date: "2023-05-23",
      },
    ],
    behance: "https://www.behance.net/gallery/126287243/_",
  },
  "a8527bc1-eb26-43ca-9099-c56bb25ec883": {
    slug: "nemer-naffa",
    kind: "ad",
    year: 2025,
    role: { ar: "تصوير", en: "Cinematography" },
    ar: {
      title: "نمر نفاع",
      text: [
        "فيلم تعريفي لشركة نمر نفاع للوحات الإعلانية والطباعة، يعرض خدماتها من داخل موقع العمل.",
      ],
    },
    en: {
      title: "Nemer Naffa",
      text: [
        "A company film for Nemer Naffa, a signage and printing business, presenting its services from the production floor.",
      ],
    },
    credits: {
      ar: ["إنتاج: FOX Multimedia Services"],
      en: ["Production: FOX Multimedia Services"],
    },
    videos: [
      {
        id: "EYWyYi2VSUE",
        w: 3840,
        h: 2160,
        seconds: 186,
        date: "2025-05-16",
      },
    ],
    behance: "https://www.behance.net/gallery/220846511/_",
  },
  "fb646761-9fe0-48c9-818e-fc33783df9cd": {
    slug: "a-million-small-things",
    kind: "short",
    year: 2020,
    role: {
      ar: "مدير تصوير ومونتير",
      en: "Director of photography, editor",
    },
    ar: {
      title: "مليون شيء صغير",
      text: [
        "«هذا الخطاب رُسم على الماء ومرميّ في الهواء، فلا تفكر به كثيراً». فيلم قصير من كتابة وإخراج يارا السعد.",
      ],
    },
    en: {
      title: "A Million Small Things",
      text: [
        "“This speech is drawn on water and thrown to the air, so do not think about it too much.” A short film written and directed by Yara Al-Saad.",
      ],
    },
    credits: {
      ar: ["سيناريو وإخراج: يارا السعد", "تمثيل: دانا السعد", "مصور: يمان عزايزة"],
      en: ["Written and directed by Yara Al-Saad", "Cast: Dana Al-Saad", "Camera: Yaman Azaizeh"],
    },
    videos: [
      {
        id: "aeDzr0ZdesM",
        w: 3840,
        h: 1460,
        seconds: 122,
        date: "2020-10-29",
      },
    ],
    behance: "https://www.behance.net/gallery/105726903/_",
  },
  "051d4e79-03c3-4957-80bc-1c1ec29f503f": {
    slug: "road-safety",
    kind: "short",
    year: 2022,
    role: {
      ar: "مدير تصوير",
      en: "Director of photography",
    },
    ar: {
      title: "السلامة المرورية",
      text: [
        "فيلم عن السلامة على الطرق وحق الناس في مساحتهم من المدينة.",
        "حصل على المركز الأول، فئة الشباب، من التحالف العالمي للشباب للسلامة على الطرق 2022.",
      ],
    },
    en: {
      title: "Road Safety",
      text: [
        "A film about road safety and people’s right to their own space in the city.",
        "First prize, Youth Category, Global Youth Coalition for Road Safety 2022.",
      ],
    },
    videos: [
      {
        id: "ndREDLHnBlg",
        w: 3840,
        h: 1634,
        seconds: 255,
        date: "2023-05-23",
      },
    ],
    behance: "https://www.behance.net/gallery/143277499/road-safety",
  },
  "17cf633f-9c8e-40db-ad01-cd95c499554e": {
    slug: "shillin",
    kind: "short",
    year: 2019,
    role: {
      ar: "مدير تصوير",
      en: "Director of photography",
    },
    ar: {
      title: "شِلن",
      text: [
        "«هذه ليست قصة طفل لديه حقيبة مدرسية وقصة قبل النوم». فيلم قصير من فكرة وإخراج طيب العمد، شارك في مهرجان كرامة.",
      ],
    },
    en: {
      title: "Shillin",
      text: [
        "“This is not the story of a child with a school bag and a bedtime story.” A short film conceived and directed by Teeb Alamad, a participant in the Karama Festival.",
      ],
    },
    credits: {
      ar: [
        "فكرة وإخراج: طيب العمد",
        "سيناريو: يارا السعد",
        "مونتاج: دانا الشرايري",
        "بطولة: سند مشربش",
      ],
      en: [
        "Concept and director: Teeb Alamad",
        "Screenplay: Yara Al-Saad",
        "Editing: Dana Al-Sharayri",
        "Lead: Sanad Mashrabash",
      ],
    },
    videos: [
      {
        id: "l6aKkycwqPY",
        w: 1920,
        h: 1080,
        seconds: 197,
        date: "2021-06-20",
      },
    ],
    behance: "https://www.behance.net/gallery/84553343/Sillin-",
  },
  "40c6ec14-0e99-4097-a154-bac345527bb2": {
    slug: "first-film",
    kind: "short",
    year: 2022,
    role: { ar: "تصوير", en: "Cinematography" },
    ar: {
      title: "Yman Film",
      text: ["فيلم قصير مع يمان بسام."],
    },
    en: {
      title: "Yman Film",
      text: ["A short film made with Yaman Bassam."],
    },
    videos: [
      {
        id: "k2LxiexiaVQ",
        w: 3840,
        h: 1700,
        seconds: 681,
        date: "2022-01-15",
      },
    ],
    behance: "https://www.behance.net/gallery/135123435/1st-Film",
  },
  "b07085e5-9f3e-403f-b7a0-27bca041a4c5": {
    slug: "city-voice",
    kind: "short",
    year: 2020,
    role: {
      ar: "تصوير",
      en: "Cinematography",
    },
    ar: {
      title: "صوت المدينة",
      text: ["«ماذا فعل صوت المدينة بك؟» فيلم قصير جداً، أقل من دقيقة، بأداء يارا عنانزة."],
    },
    en: {
      title: "City Voice",
      text: [
        "“What has the voice of the city done to you?” A very short film, under a minute, performed by Yara Ananzeh.",
      ],
    },
    credits: {
      ar: ["أداء: يارا عنانزة"],
      en: ["Performance: Yara Ananzeh"],
    },
    videos: [
      {
        id: "dRSCdCcOPp8",
        w: 1920,
        h: 1920,
        seconds: 54,
        date: "2020-05-16",
      },
    ],
    behance: "https://www.behance.net/gallery/97215567/_",
  },
  "e57cb6b5-9b45-4d17-8265-171a381fc203": {
    slug: "simma-app",
    kind: "ad",
    year: 2022,
    role: { ar: "مشاركة في الإخراج، تصوير", en: "Co-director, cinematography" },
    ar: {
      title: "تطبيق Simma",
      text: ["إعلان لتطبيق Simma على الهاتف، من الطلب إلى وصول الصندوق."],
    },
    en: {
      title: "Simma App",
      text: ["A commercial for the Simma mobile app, from placing the order to opening the box."],
    },
    videos: [
      {
        id: "l9jpJ6OcwIM",
        w: 3840,
        h: 2160,
        seconds: 60,
        date: "2022-11-30",
      },
    ],
    behance: "https://www.behance.net/gallery/158224307/Simma-mobile-app",
  },
  "c132650d-b629-469b-9cc8-dd6a696f33ac": {
    slug: "error-017",
    kind: "short",
    year: 2020,
    role: {
      ar: "مدير تصوير",
      en: "Director of photography",
    },
    ar: {
      title: "خطأ 017",
      text: [
        "فيلم قصير حصل على جائزة أفضل فيلم من منتور العربية، وفاز في مهرجان Plural+ للشباب ومهرجان United for Film Peace ومهرجان مراكش الدولي.",
      ],
    },
    en: {
      title: "Error 017",
      text: [
        "A short film that won Best Film from Mentor Arabia, and was a winner at the Plural+ Youth Video Festival, the United for Film Peace Festival and the Marrakech International Film Festival.",
      ],
    },
    credits: { ar: ["إخراج: بيان أبو طعيمة"], en: ["Director: Bayan Abu Tuaimah"] },
    videos: [
      {
        id: "5Dp6YjG-3T0",
        w: 1920,
        h: 1080,
        seconds: 129,
        date: "2020-12-18",
      },
    ],
    behance: "https://www.behance.net/gallery/94344913/Error-017-Short-Film",
  },
  "a954c83d-f655-4b37-ab33-afb2ad2fcbee": {
    slug: "amal-dead-sea-pandemic",
    kind: "short",
    year: 2021,
    role: { ar: "تصوير", en: "Cinematography" },
    ar: {
      title: "أمل | جائحة البحر الميت",
      text: ["فيلم قصير من عام 2021، بمشاركة ريم جواد ولين عثامنة."],
    },
    en: {
      title: "Amal | Dead Sea Pandemic",
      text: ["A short film from 2021, made with Reem Jawad and Leen Athamneh."],
    },
    videos: [
      {
        id: "SUuZYj2oGIk",
        w: 1920,
        h: 850,
        seconds: 398,
        date: "2021-06-15",
        title: {
          ar: "الفيلم",
          en: "The film",
        },
      },
      {
        id: "c9c3vcG5X4U",
        w: 3840,
        h: 1700,
        seconds: 25,
        date: "2021-06-22",
        title: {
          ar: "التشويقة",
          en: "Trailer",
        },
      },
    ],
    behance: "https://www.behance.net/gallery/118091347/Amal-short-film",
  },
  "cfa82b6a-a984-4240-a8bb-1ce22c172f10": {
    slug: "duwaira",
    kind: "short",
    year: 2020,
    role: {
      ar: "تصوير ومونتاج وتلوين",
      en: "Cinematography, editing, colour",
    },
    ar: {
      title: "دويرة",
      text: ["فيلم قصير من فكرة وإخراج طيب العمد عن شباب الوطن العربي وتطلعاتهم ومخاوفهم."],
    },
    en: {
      title: "Duwaira",
      text: [
        "A short film conceived and directed by Teeb Alamad about young people in the Arab world, their hopes and their fears.",
      ],
    },
    credits: {
      ar: [
        "فكرة وإخراج: طيب العمد",
        "تصوير: يمان عزايزة، أحمد حدّاد",
        "صوت: نجوى اعسيلة",
        "ترجمة: أريج وليد",
      ],
      en: [
        "Concept and director: Teeb Alamad",
        "Cinematography: Yaman Azaizeh, Ahmad Haddad",
        "Sound: Najwa Issileh",
        "Translation: Areej Waleed",
      ],
    },
    videos: [
      {
        id: "jcIuF7Tw5YE",
        w: 3840,
        h: 1600,
        seconds: 224,
        date: "2020-11-15",
      },
    ],
    behance: "https://www.behance.net/gallery/107906989/_",
  },
  "c105f407-9a5f-41b8-b96d-ebc69dfd9935": {
    slug: "not-me",
    kind: "short",
    year: 2020,
    role: {
      ar: "تصوير ومونتاج",
      en: "Cinematography, editing",
    },
    ar: {
      title: "مش أنا",
      text: [
        "فيلم قصير من إخراج نور صالح وسيناريو جميلة طالب، أُنجز في الجامعة الأردنية بإشراف د. ديران ملاتجليان.",
      ],
    },
    en: {
      title: "Not Me",
      text: [
        "A short film directed by Noor Saleh and written by Jamila Taleb, made at the University of Jordan.",
      ],
    },
    credits: {
      ar: [
        "إخراج: نور صالح",
        "فكرة وسيناريو: جميلة طالب",
        "تمثيل: ريانا إبراهيم",
        "صوت: وعد الرفاعي",
        "موسيقى: عاصم يوسف",
      ],
      en: [
        "Director: Noor Saleh",
        "Concept and screenplay: Jamila Taleb",
        "Cast: Riana Ibrahim",
        "Voice: Waad Al-Rifai",
        "Music: Asem Yousef",
      ],
    },
    videos: [
      {
        id: "4fKd5Ew5_rI",
        w: 1920,
        h: 1080,
        seconds: 190,
        date: "2020-12-29",
      },
    ],
    behance: "https://www.behance.net/gallery/109517925/_",
  },
  "79431383-9346-4c18-b0dc-9d5314be5c56": {
    slug: "you-seem-strange",
    kind: "short",
    year: 2021,
    role: { ar: "تصوير", en: "Cinematography" },
    ar: {
      title: "تبدو غريباً",
      text: ["فيلم قصير مع بشرى صرايرة، بين شوارع المدينة وجدارياتها."],
    },
    en: {
      title: "You Seem Strange",
      text: ["A short film with Bushra Sarayreh, among the city’s streets and murals."],
    },
    videos: [
      {
        id: "w4Zq0Zi7cX8",
        w: 1920,
        h: 900,
        seconds: 256,
        date: "2022-04-07",
      },
    ],
    behance: "https://www.behance.net/gallery/133992723/_",
  },
  "5fdff5d3-8c24-427b-9b50-d5b7446f1b97": {
    slug: "hope-maker",
    kind: "short",
    year: 2020,
    role: {
      ar: "تصوير ومونتاج",
      en: "Cinematography, editing",
    },
    ar: {
      title: "صانع الأمل",
      text: ["«كلُّ إنسان على هذه الأرض لديه قصة». فيلم قصير من فكرة وإخراج وتمثيل مطيع ياسين."],
    },
    en: {
      title: "Hope Maker",
      text: [
        "“Every person on this earth has a story.” A short film conceived, directed and performed by Motei Yaseen.",
      ],
    },
    credits: {
      ar: ["فكرة وإخراج وتمثيل: مطيع ياسين", "نص: طيب العمد"],
      en: ["Concept, director and cast: Motei Yaseen", "Text: Teeb Alamad"],
    },
    videos: [
      {
        id: "NUYplWanxE8",
        w: 1920,
        h: 1080,
        seconds: 276,
        date: "2020-06-12",
      },
    ],
    behance: "https://www.behance.net/gallery/98788367/_",
  },
  "e1d47984-7169-477e-8aea-ac0e41b089c2": {
    slug: "rituals-of-resistance",
    kind: "doc",
    year: 2023,
    role: {
      ar: "تصوير",
      en: "Cinematography",
    },
    ar: {
      title: "شعائر مقاومة",
      text: [
        "فنانون فلسطينيون يعبّرون عن رؤيتهم وحنينهم، ويستخدمون فنهم ليوصلوا قصصهم إلى العالم. ينتقل الفيلم بينهم وبين أعمالهم، ويرفضون جميعاً أن تنطفئ الذاكرة.",
      ],
    },
    en: {
      title: "Rituals of Resistance",
      text: [
        "Palestinian artists speak of their vision and longing, and use their art to carry their stories to the world. The film moves between them and their work, all refusing to let memory fade.",
      ],
    },
    credits: {
      ar: ["تصوير: يمان بسام، أحمد حدّاد"],
      en: ["Cinematography: Yaman Bassam, Ahmad Haddad"],
    },
    videos: [
      {
        id: "41rQ9Qf2Nhc",
        w: 3840,
        h: 2160,
        seconds: 916,
        date: "2026-06-18",
      },
    ],
    behance: "https://www.behance.net/gallery/173894345/_",
  },
  "a6565eba-03b5-41df-998b-917734db9e3b": {
    slug: "dar-al-saraya-museum",
    kind: "doc",
    year: 2021,
    role: { ar: "تصوير", en: "Cinematography" },
    ar: {
      title: "متحف دار السرايا",
      text: ["وثائقي قصير عن متحف دار السرايا في إربد وقطعه الأثرية، بأصوات من يعرفون المكان."],
    },
    en: {
      title: "Dar Al-Saraya Museum",
      text: [
        "A short documentary about the Dar Al-Saraya Museum in Irbid and its artefacts, told by people who know the place.",
      ],
    },
    videos: [
      {
        id: "J2c65OoADwc",
        w: 1920,
        h: 900,
        seconds: 191,
        date: "2022-04-07",
      },
    ],
    behance: "https://www.behance.net/gallery/133944345/_",
  },
};

const BY_SLUG = new Map(
  Object.entries(WORK_DETAILS).map(([id, d]) => [d.slug, { id, details: d }]),
);

export function workBySlug(slug: string) {
  return BY_SLUG.get(slug);
}
