import { createFileRoute } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { CvPage } from "@/components/CvView";
import { jsonLd, pageHead, personSchema, profilePageSchema } from "@/lib/seo";

export const Route = createFileRoute("/cv")({
  head: () => ({
    ...pageHead({
      path: "/cv",
      title: "السيرة الذاتية | أحمد حدّاد، مدير تصوير ومخرج",
      description:
        "السيرة الذاتية لأحمد حدّاد، مدير تصوير ومخرج من إربد، الأردن: الخبرة، الأفلام والجوائز، العملاء، المعدات والمهارات.",
      alternates: { ar: "/cv", en: "/en/cv" },
    }),
    scripts: [jsonLd(personSchema("ar"), profilePageSchema("/cv", "ar"))],
  }),
  component: ArabicCvPage,
});

function ArabicCvPage() {
  const { i18n } = useTranslation();
  return <CvPage lang={i18n.language === "ar" ? "ar" : "en"} />;
}
