import { createFileRoute, notFound } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { WorkPage, workHead } from "@/components/WorkPage";
import { workBySlug } from "@/lib/work-details";

export const Route = createFileRoute("/work_/$slug")({
  loader: ({ params }) => {
    if (!workBySlug(params.slug)) throw notFound();
  },
  head: ({ params }) => workHead(params.slug, "ar"),
  component: ArabicWorkPage,
});

function ArabicWorkPage() {
  const { slug } = Route.useParams();
  const { i18n } = useTranslation();
  return <WorkPage slug={slug} lang={i18n.language === "ar" ? "ar" : "en"} />;
}
