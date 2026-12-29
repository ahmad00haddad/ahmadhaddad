import { createFileRoute, notFound } from "@tanstack/react-router";
import { useTranslation } from "react-i18next";
import { ServicePage, serviceHead } from "@/components/ServicePage";
import { serviceBySlug } from "@/lib/service-pages";

export const Route = createFileRoute("/services_/$slug")({
  loader: ({ params }) => {
    if (!serviceBySlug(params.slug)) throw notFound();
  },
  head: ({ params }) => serviceHead(params.slug, "ar"),
  component: ArabicServicePage,
});

function ArabicServicePage() {
  const { slug } = Route.useParams();
  const { i18n } = useTranslation();
  return <ServicePage slug={slug} lang={i18n.language === "ar" ? "ar" : "en"} />;
}
