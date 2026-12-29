import { createFileRoute, notFound } from "@tanstack/react-router";
import { WorkPage, workHead } from "@/components/WorkPage";
import { workBySlug } from "@/lib/work-details";

export const Route = createFileRoute("/en_/work/$slug")({
  loader: ({ params }) => {
    if (!workBySlug(params.slug)) throw notFound();
  },
  head: ({ params }) => workHead(params.slug, "en"),
  component: EnglishWorkPage,
});

function EnglishWorkPage() {
  return <WorkPage slug={Route.useParams().slug} lang="en" />;
}
