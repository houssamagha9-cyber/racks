import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PlaceGrid } from "@/components/site/place-card";
import { Shell } from "@/components/site/shell";
import { getStore, loopBySlug } from "@/data/racks";
import { breadcrumbLd, itemListLd, seoHead } from "@/lib/seo";

export const Route = createFileRoute("/loops/$slug")({
  loader: ({ params }) => {
    if (!loopBySlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  notFoundComponent: Missing,
  head: ({ loaderData }) => {
    const loop = loopBySlug(loaderData?.slug ?? "");
    const path = loop ? `/loops/${loop.slug}` : "/loops";
    const stops = loop ? loop.stops.map((item) => getStore(item)).filter((item) => item != null) : [];
    return seoHead({
      title: loop ? `${loop.title}: Thrift Store Route | Racks` : "Loop — Racks",
      description: loop?.description ?? "Thrift loop.",
      path,
      jsonLd: loop
        ? [
            itemListLd(loop.title, path, stops),
            breadcrumbLd([
              { name: "Racks", path: "/" },
              { name: loop.title, path },
            ]),
          ]
        : [],
    });
  },
  component: LoopPage,
});

function LoopPage() {
  const { slug } = Route.useLoaderData();
  const loop = loopBySlug(slug);
  if (!loop) return <Missing />;
  const stops = loop.stops.map((item) => getStore(item)).filter((item) => item != null);
  return (
    <Shell>
      <div className="mx-auto w-full max-w-6xl px-5 py-10">
        <h1 className="text-5xl text-fg">{loop.title}</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">{loop.description}</p>
        <div className="mt-4 max-w-3xl space-y-4">
          {loop.body.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-muted">
              {paragraph}
            </p>
          ))}
        </div>
        <h2 className="mt-8 text-3xl text-fg">{stops.length} stops</h2>
        <div className="mt-4">
          <PlaceGrid places={stops} />
        </div>
      </div>
    </Shell>
  );
}

function Missing() {
  return (
    <Shell>
      <div className="mx-auto max-w-xl px-5 py-20">
        <h1 className="text-4xl text-fg">That loop is not a page</h1>
        <Link to="/loops" className="mt-6 inline-flex min-h-11 items-center text-brass">
          All loops
        </Link>
      </div>
    </Shell>
  );
}
