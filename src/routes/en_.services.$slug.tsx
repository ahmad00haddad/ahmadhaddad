import { createFileRoute, notFound } from "@tanstack/react-router";
import { ServicePage, serviceHead } from "@/components/ServicePage";
import { serviceBySlug } from "@/lib/service-pages";

export const Route = createFileRoute("/en_/services/$slug")({
  loader: ({ params }) => {
    if (!serviceBySlug(params.slug)) throw notFound();
  },
  head: ({ params }) => serviceHead(params.slug, "en"),
  component: EnglishServicePage,
});

function EnglishServicePage() {
  return <ServicePage slug={Route.useParams().slug} lang="en" />;
}
