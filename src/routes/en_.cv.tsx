import { createFileRoute } from "@tanstack/react-router";
import { CvPage } from "@/components/CvView";
import { jsonLd, pageHead, personSchema, profilePageSchema } from "@/lib/seo";

export const Route = createFileRoute("/en_/cv")({
  head: () => ({
    ...pageHead({
      path: "/en/cv",
      lang: "en",
      title: "CV | Ahmad Haddad, Director of Photography in Jordan",
      description:
        "CV of Ahmad Haddad, director of photography and director based in Irbid, Jordan: experience, films and awards, clients, cameras and skills.",
      alternates: { ar: "/cv", en: "/en/cv" },
    }),
    scripts: [jsonLd(personSchema("en"), profilePageSchema("/en/cv", "en"))],
  }),
  component: () => <CvPage lang="en" />,
});
