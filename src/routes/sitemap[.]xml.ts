import { createFileRoute } from "@tanstack/react-router";
import type {} from "@tanstack/react-start";

import { SITE_URL as BASE_URL } from "@/lib/profile";
import { SERVICE_PAGES } from "@/lib/service-pages";
import { loadForSsr } from "@/lib/ssr-content";
import { WORK_DETAILS } from "@/lib/work-details";

const ENTRIES = [
  { path: "/", priority: "1.0", changefreq: "weekly" as const },
  { path: "/en", priority: "0.9", changefreq: "monthly" as const },
  { path: "/about", priority: "0.8", changefreq: "monthly" as const },
  { path: "/work", priority: "0.9", changefreq: "weekly" as const },
  { path: "/services", priority: "0.8", changefreq: "monthly" as const },
  { path: "/contact", priority: "0.7", changefreq: "monthly" as const },
  { path: "/cv", priority: "0.8", changefreq: "monthly" as const },
  { path: "/en/cv", priority: "0.8", changefreq: "monthly" as const },
  ...SERVICE_PAGES.flatMap(({ slug }) => [
    { path: `/services/${slug}`, priority: "0.8", changefreq: "monthly" as const },
    { path: `/en/services/${slug}`, priority: "0.8", changefreq: "monthly" as const },
  ]),
];

/** Works hidden in the admin panel stay out; if the database is unreachable, all are listed. */
async function workEntries() {
  const published = await loadForSsr<{ id: string }>("works");
  const ids = published && new Set(published.map((w) => w.id));
  return Object.entries(WORK_DETAILS)
    .filter(([id]) => !ids || ids.has(id))
    .flatMap(([, { slug }]) => [
      { path: `/work/${slug}`, priority: "0.7", changefreq: "monthly" as const },
      { path: `/en/work/${slug}`, priority: "0.7", changefreq: "monthly" as const },
    ]);
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const urls = [...ENTRIES, ...(await workEntries())].map((e) =>
          [
            "  <url>",
            `    <loc>${BASE_URL}${e.path}</loc>`,
            `    <changefreq>${e.changefreq}</changefreq>`,
            `    <priority>${e.priority}</priority>`,
            "  </url>",
          ].join("\n"),
        );
        const xml = [
          '<?xml version="1.0" encoding="UTF-8"?>',
          '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
          ...urls,
          "</urlset>",
        ].join("\n");
        return new Response(xml, {
          headers: {
            "Content-Type": "application/xml",
            "Cache-Control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
