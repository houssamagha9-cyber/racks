import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PlaceGrid } from "@/components/site/place-card";
import { Shell } from "@/components/site/shell";
import { fitBySlug, stores } from "@/data/racks";
import { breadcrumbLd, itemListLd, seoHead } from "@/lib/seo";

export const Route = createFileRoute("/fits/$slug")({
  loader: ({ params }) => {
    if (!fitBySlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  notFoundComponent: Missing,
  head: ({ loaderData }) => {
    const fit = fitBySlug(loaderData?.slug ?? "");
    const path = fit ? `/fits/${fit.slug}` : "/fits";
    return seoHead({
      title: fit ? fit.seoTitle : "Filter — Racks",
      description: fit?.description ?? "Thrift filter.",
      path,
      jsonLd: fit
        ? [
            itemListLd(fit.heading, path, stores.filter(fit.test)),
            breadcrumbLd([
              { name: "Racks", path: "/" },
              { name: fit.title, path },
            ]),
          ]
        : [],
    });
  },
  component: FitPage,
});

function FitPage() {
  const { slug } = Route.useLoaderData();
  const fit = fitBySlug(slug);
  if (!fit) return <Missing />;
  const rows = stores.filter(fit.test);
  return (
    <Shell>
      <div className="mx-auto w-full max-w-6xl px-5 py-10">
        <p className="text-sm text-brass">One question</p>
        <h1 className="mt-2 text-5xl text-fg">{fit.heading}</h1>
        <div className="mt-4 max-w-3xl space-y-4">
          {fit.body.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-muted">
              {paragraph}
            </p>
          ))}
        </div>
        <h2 className="mt-8 text-3xl text-fg">
          {rows.length} {rows.length === 1 ? "place" : "places"} with addresses and hours
        </h2>
        <div className="mt-4">
          <PlaceGrid places={rows} />
        </div>
      </div>
    </Shell>
  );
}

function Missing() {
  return (
    <Shell>
      <div className="mx-auto max-w-xl px-5 py-20">
        <h1 className="text-4xl text-fg">That filter is not a page</h1>
        <Link to="/fits" className="mt-6 inline-flex min-h-11 items-center text-brass">
          All filters
        </Link>
      </div>
    </Shell>
  );
}
