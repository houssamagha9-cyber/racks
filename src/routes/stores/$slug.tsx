import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { PlaceGrid } from "@/components/site/place-card";
import { HoursNow } from "@/components/site/open-mark";
import { btnPrimary, Shell } from "@/components/site/shell";
import {
  cityBySlug,
  flagLabel,
  getStore,
  nearestShops,
  kindLabel,
  rackSearch,
  stores,
  type Store,
} from "@/data/racks";
import { bumpStat, holdPin, toggleCompare, toggleShortlist, useRacksStore } from "@/lib/venue-store";
import { PlateImage } from "@/components/site/plate-image";
import { breadcrumbLd, clip, seoHead, storeLd } from "@/lib/seo";

export const Route = createFileRoute("/stores/$slug")({
  loader: ({ params }) => ({ slug: params.slug }),
  head: ({ loaderData }) => {
    const place = getStore(loaderData?.slug ?? "");
    const city = place ? cityBySlug(place.citySlug) : null;
    const path = place ? `/stores/${place.slug}` : "/stores";
    return seoHead({
      title: place ? placeTitle(place) : "Shop — Racks",
      description: place ? placeDescription(place) : "Thrift shop.",
      path,
      // Unknown addresses can still be a shop saved on this phone, so they render but stay out of search.
      noindex: !place,
      jsonLd: place
        ? [
            storeLd(place),
            breadcrumbLd([
              { name: "Racks", path: "/" },
              { name: city?.name ?? place.city, path: city ? `/cities/${city.slug}` : "/cities" },
              { name: place.name, path },
            ]),
          ]
        : [],
    });
  },
  component: PlacePage,
});

/** Adds the site name only when the title still fits in a search result. */
function branded(title: string) {
  return title.length <= 55 ? `${title} | Racks` : title;
}

function placeTitle(place: Store) {
  if (place.role === "dropoff") {
    const spot = place.name.replace("Goodwill drop-off, ", "");
    const where = spot === place.city ? `${place.city}, ${place.state}` : `${spot}, ${place.city} ${place.state}`;
    return branded(place.closed ? `Closed: Goodwill Donation Center, ${where}` : `Goodwill Donation Center, ${where}`);
  }
  const where = place.name.includes(place.city) ? place.state : `${place.city}, ${place.state}`;
  return branded(`${place.name}, ${where}: ${place.closed ? "Permanently Closed" : "Hours & Address"}`);
}

function placeDescription(place: Store) {
  if (place.closed) return clip(`${place.blurb} Old address: ${place.address}.`);
  if (place.role === "dropoff") {
    return clip(`Goodwill donation center at ${place.address}. Hours: ${place.hours}. Donations only, not a store. See the nearest Goodwill shops.`);
  }
  return clip(`${place.name}, ${place.address}. Hours: ${place.hours}. ${place.blurb}`);
}

function PlacePage() {
  const { slug } = Route.useLoaderData();
  const { custom, ready, shortlist, compare, pins } = useRacksStore();
  const [pinNote, setPinNote] = useState<string | null>(null);
  const place = getStore(slug) ?? custom.find((item) => item.slug === slug) ?? null;

  useEffect(() => {
    if (place) bumpStat("views", `place:${place.slug}`);
  }, [place]);

  if (!place) {
    return (
      <Shell>
        <div className="mx-auto max-w-xl px-5 py-20">
          <h1 className="text-4xl text-fg">{ready ? "That shop is not in the index" : "Opening listing"}</h1>
          <Link to="/stores" search={rackSearch()} className="mt-6 inline-flex min-h-11 items-center text-brass">
            Back to shops
          </Link>
        </div>
      </Shell>
    );
  }

  const city = cityBySlug(place.citySlug);
  const related = stores
    .filter((item) => item.citySlug === place.citySlug && item.slug !== place.slug && !item.closed && item.role === place.role)
    .slice(0, 6);
  const nearby = nearestShops(place);
  const saved = shortlist.includes(place.slug);
  const picked = compare.includes(place.slug);
  const pinned = pins.some((pin) => pin.slug === place.slug);
  const directory = getStore(place.slug);

  return (
    <Shell>
      <article className="mx-auto w-full max-w-6xl px-5 py-10">
        <p className="text-sm text-muted">
          {city ? (
            <Link to="/cities/$slug" params={{ slug: city.slug }} className="hover:text-fg">
              {city.name}
            </Link>
          ) : (
            place.city
          )}
          {" · "}
          {place.state}
          {place.closed ? " · Permanently closed" : ""}
        </p>
        <h1 className="mt-3 text-5xl text-fg">{place.name}</h1>
        <p className="mt-3 max-w-2xl text-lg text-muted">{place.blurb}</p>
        <HoursNow hours={place.hours} closed={place.closed} />
        <div className="mt-6">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            <Fact
              label="Address"
              value={place.address}
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.address)}`}
            />
            <Fact label="Hours" value={place.hours} />
            <Fact label="Phone" value={place.phone ?? "Not listed"} href={place.phone ? telHref(place.phone) : undefined} />
            <Fact label="Kind" value={kindLabel[place.kind]} />
            <Fact label="Sunday" value={flagLabel(place.sunday)} />
            <Fact label="Furniture" value={flagLabel(place.furniture)} />
            <Fact label="Books" value={flagLabel(place.books)} />
            <Fact label="Bargain floor" value={flagLabel(place.bargain)} />
            <Fact label="Donation drop" value={flagLabel(place.donation)} />
          </div>
        </div>
        <div className="mt-8 max-w-3xl space-y-4">
          {place.about.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="text-muted">
              {paragraph}
            </p>
          ))}
          <p className="text-sm text-muted">Source: {place.source}</p>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {place.website ? (
            <a href={place.website} target="_blank" rel="noopener noreferrer" className={btnPrimary}>
              Open the source site
            </a>
          ) : null}
          <button
            type="button"
            onClick={() => toggleShortlist(place.slug)}
            className="inline-flex min-h-11 items-center rounded-md border border-line px-4 text-sm text-fg"
          >
            {saved ? "Saved" : "Save"}
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(place.slug)}
            className="inline-flex min-h-11 items-center rounded-md border border-line px-4 text-sm text-fg"
          >
            {picked ? "In compare" : "Compare"}
          </button>
          {directory && !place.closed && place.role === "shop" ? (
            <button
              type="button"
              onClick={() => {
                const result = holdPin(place.slug, place.citySlug);
                setPinNote(
                  result === "full" ? "This city already has two pin previews. Remove one on Advertise." : null,
                );
              }}
              className="inline-flex min-h-11 items-center rounded-md border border-line px-4 text-sm text-fg"
            >
              {pinned ? "Pin preview on" : "Preview a pin"}
            </button>
          ) : null}
        </div>
        {directory && !place.closed && place.role === "shop" ? (
          <p className="mt-3 max-w-xl text-sm text-muted">
            A pin preview sits on this city’s page and on Open today. It stays on this phone. Two per city. It is not a
            charge. The rate card is on{" "}
            <Link to="/advertise" className="text-brass">
              Advertise
            </Link>
            .
          </p>
        ) : null}
        {pinNote ? <p className="mt-2 text-sm text-brass">{pinNote}</p> : null}
        <figure className="mt-10 max-w-2xl overflow-hidden rounded-lg border border-line">
          <PlateImage
            src={place.image}
            alt={place.imageAlt}
            sizes="(min-width: 712px) 672px, 100vw"
            className="frame-photo w-full object-cover"
          />
          <figcaption className="px-4 py-3 text-sm text-muted">
            Illustration, not a picture of {place.name}.
          </figcaption>
        </figure>
        {nearby.length > 0 ? (
          <section className="mt-12 max-w-3xl">
            <h2 className="text-3xl text-fg">Nearest shops to this address</h2>
            <ul className="mt-4 space-y-3">
              {nearby.map(({ store, miles }) => (
                <li key={store.slug}>
                  <Link to="/stores/$slug" params={{ slug: store.slug }} className="text-brass">
                    {store.name}
                  </Link>
                  <span className="text-sm text-muted">
                    {" "}
                    · {miles.toFixed(1)} miles in a straight line · {store.hours}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
        {related.length > 0 ? (
          <section className="mt-12">
            <h2 className="text-3xl text-fg">{place.role === "shop" ? "More shops" : "More donation centers"} in {city?.name ?? place.city}</h2>
            <div className="mt-6">
              <PlaceGrid places={related} />
            </div>
          </section>
        ) : null}
      </article>
    </Shell>
  );
}

function telHref(phone: string) {
  return `tel:+1${phone.replace(/ext.*$/, "").replace(/\D/g, "")}`;
}

function Fact({ label, value, href }: { label: string; value: string; href?: string }) {
  return (
    <div className="rounded-lg border border-line bg-surface px-4 py-3">
      <p className="text-xs text-muted">{label}</p>
      <p className="mt-1 text-fg">
        {href ? (
          <a href={href} className="underline underline-offset-4 hover:text-brass">
            {value}
          </a>
        ) : (
          value
        )}
      </p>
    </div>
  );
}
