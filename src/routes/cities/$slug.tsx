import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { PinPreview } from "@/components/site/pin-preview";
import { PlaceGrid } from "@/components/site/place-card";
import { Shell } from "@/components/site/shell";
import { cityBySlug, dropsInCity, stores, storesInCity } from "@/data/racks";
import { Faq } from "@/components/site/faq";
import { cityDescription, cityFaq, cityHeading, cityTitle } from "@/lib/city-seo";
import { breadcrumbLd, faqLd, itemListLd, seoHead } from "@/lib/seo";

export const Route = createFileRoute("/cities/$slug")({
  loader: ({ params }) => {
    if (!cityBySlug(params.slug)) throw notFound();
    return { slug: params.slug };
  },
  notFoundComponent: Missing,
  head: ({ loaderData }) => {
    const city = cityBySlug(loaderData?.slug ?? "");
    const shops = storesInCity(loaderData?.slug ?? "");
    const drops = dropsInCity(loaderData?.slug ?? "");
    const title = city ? cityTitle(city) : "City — Racks";
    const path = city ? `/cities/${city.slug}` : "/cities";
    return seoHead({
      title,
      description: city ? cityDescription(city) : "Thrift stores by city.",
      path,
      jsonLd: city
        ? [
            itemListLd(cityHeading(city), path, [...shops, ...drops]),
            faqLd(cityFaq(city)),
            breadcrumbLd([
              { name: "Racks", path: "/" },
              { name: city.name, path },
            ]),
          ]
        : [],
    });
  },
  component: CityPage,
});

function CityPage() {
  const { slug } = Route.useLoaderData();
  const city = cityBySlug(slug);
  if (!city) return <Missing />;
  const rows = storesInCity(city.slug);
  const drops = dropsInCity(city.slug);
  const heading = cityHeading(city);
  return (
    <Shell>
      <div className="mx-auto w-full max-w-6xl px-5 py-10">
        <p className="text-sm text-brass">{city.state}</p>
        <h1 className="mt-2 text-5xl text-fg">{heading}</h1>
        <div className="mt-4 max-w-3xl space-y-4">
          {city.intro.map((paragraph) => (
            <p key={paragraph.slice(0, 32)} className="text-muted">
              {paragraph}
            </p>
          ))}
        </div>
        {rows.length > 0 ? (
          <>
            <h2 className="mt-8 text-3xl text-fg">
              {rows.length === 1 ? "1 store" : `${rows.length} stores`} with addresses and hours
            </h2>
            <div className="mt-4">
              <PlaceGrid places={rows} />
            </div>
          </>
        ) : (
          <p className="mt-6 text-muted">No store in this city has confirmed hours on this list yet. The donation centers are below.</p>
        )}
        {drops.length > 0 ? (
          <section className="mt-12">
            <h2 className="text-3xl text-fg">Donation centers in {city.name}</h2>
            <p className="mt-2 max-w-2xl text-sm text-muted">
              These take donations. They do not sell anything.
            </p>
            <div className="mt-4">
              <PlaceGrid places={drops} />
            </div>
          </section>
        ) : null}
        {stores.some((store) => store.citySlug === city.slug && store.closed) ? (
          <p className="mt-6 text-sm text-muted">
            Closed, still listed so the old address does not fool you:{" "}
            {stores
              .filter((store) => store.citySlug === city.slug && store.closed)
              .map((store) => (
                <Link key={store.slug} to="/stores/$slug" params={{ slug: store.slug }} className="mr-3 text-brass">
                  {store.name}
                </Link>
              ))}
          </p>
        ) : null}
        {city.unconfirmed ? (
          <section className="mt-12 max-w-3xl">
            <h2 className="text-3xl text-fg">Other places to call first</h2>
            <p className="mt-2 text-muted">
              Local coverage and other directories name these places in {city.name}. Racks has not confirmed that they
              are open or what their hours are, so call before you drive.
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5 text-muted">
              {city.unconfirmed.map((row) => (
                <li key={row}>{row}</li>
              ))}
            </ul>
          </section>
        ) : null}
        <Faq title={`Thrifting and donating in ${city.name}`} rows={cityFaq(city)} />
        <PinPreview citySlug={city.slug} />
      </div>
    </Shell>
  );
}

function Missing() {
  return (
    <Shell>
      <div className="mx-auto max-w-xl px-5 py-20">
        <h1 className="text-4xl text-fg">That city is not a page</h1>
        <Link to="/cities" className="mt-6 inline-flex min-h-11 items-center text-brass">
          All cities
        </Link>
      </div>
    </Shell>
  );
}
