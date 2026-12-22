import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PlaceGrid } from "@/components/site/place-card";
import { Shell } from "@/components/site/shell";
import { chainBySlug, stores } from "@/data/racks";
import { breadcrumbLd, itemListLd, seoHead } from "@/lib/seo";

export const Route = createFileRoute("/chains/$slug")({
  loader: ({ params }) => {
    if (!chainBySlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  notFoundComponent: Missing,
  head: ({ loaderData }) => {
    const chain = chainBySlug(loaderData?.slug ?? "");
    const path = chain ? `/chains/${chain.slug}` : "/chains";
    return seoHead({
      title: chain ? chain.seoTitle : "Chain — Racks",
      description: chain?.description ?? "Thrift chain.",
      path,
      jsonLd: chain
        ? [
            itemListLd(chain.heading, path, stores.filter(chain.test)),
            breadcrumbLd([
              { name: "Racks", path: "/" },
              { name: chain.title, path },
            ]),
          ]
        : [],
    });
  },
  component: ChainPage,
});

function ChainPage() {
  const { slug } = Route.useLoaderData();
  const chain = chainBySlug(slug);
  if (!chain) return <Missing />;
  const rows = stores.filter(chain.test);
  return (
    <Shell>
      <div className="mx-auto w-full max-w-6xl px-5 py-10">
        <p className="text-sm text-brass">One name</p>
        <h1 className="mt-2 text-5xl text-fg">{chain.heading}</h1>
        <div className="mt-4 max-w-3xl space-y-4">
          {chain.body.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-muted">
              {paragraph}
            </p>
          ))}
        </div>
        {chain.slug === "goodwill" ? (
          <p className="mt-4 text-sm text-muted">
            Donation centers are not on this page.{" "}
            <Link to="/fits/$slug" params={{ slug: "donate" }} className="text-brass">
              Where to donate clothes
            </Link>
            .
          </p>
        ) : null}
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
        <h1 className="text-4xl text-fg">That name is not a page</h1>
        <Link to="/chains" className="mt-6 inline-flex min-h-11 items-center text-brass">
          All names
        </Link>
      </div>
    </Shell>
  );
}
