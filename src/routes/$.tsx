import { createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { resolveImportedPath } from "../lib/imported-site";

export const Route = createFileRoute("/$")({
  beforeLoad: ({ params }) => {
    const target = resolveImportedPath(params._splat ?? "");
    if (target.media) throw redirect({ href: target.media });
    if (!target.page) throw notFound();
  },
  head: ({ params }) => {
    const title = resolveImportedPath(params._splat ?? "").page?.title ?? "Feeldream";
    return { meta: [
      { title },
      { name: "description", content: "Script HTML Feeldream" },
      { property: "og:title", content: title },
      { property: "og:description", content: "Script HTML Feeldream" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ] };
  },
  component: ImportedPage,
});

function ImportedPage() {
  const { _splat } = Route.useParams();
  const page = resolveImportedPath(_splat ?? "").page;
  if (!page) return null;
  return <iframe className="imported-page" src={page.src} title={page.title} allow="autoplay; fullscreen" />;
}