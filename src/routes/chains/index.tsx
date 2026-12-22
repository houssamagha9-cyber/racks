import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/shell";
import { chains, stores } from "@/data/racks";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/chains/")({
  head: () =>
    seoHead({
      title: "Goodwill, Habitat & Vintage Stores in Memphis | Racks",
      description:
        "Memphis-area Goodwill stores, Habitat ReStores, vintage shops, and resale stores, each with addresses and hours.",
      path: "/chains",
    }),
  component: ChainsPage,
});

function ChainsPage() {
  return (
    <Shell>
      <div className="mx-auto w-full max-w-6xl px-5 py-10">
        <h1 className="text-5xl text-fg">Goodwill, Habitat, vintage, and resale</h1>
        <p className="mt-3 max-w-2xl text-muted">
          A map pin is a bad answer to “Goodwill near me” when half the pins are drop-offs. Each page below is one
          name, and it only includes doors a source described.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2">
          {chains.map((chain) => (
            <li key={chain.slug} className="rounded-lg border border-line bg-surface p-5">
              <h2 className="text-3xl text-fg">
                <Link to="/chains/$slug" params={{ slug: chain.slug }} className="hover:text-brass">
                  {chain.heading}
                </Link>
              </h2>
              <p className="mt-2 text-sm tabular-nums text-muted">{stores.filter(chain.test).length} shops</p>
              <p className="mt-3 text-sm text-muted">{chain.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </Shell>
  );
}
