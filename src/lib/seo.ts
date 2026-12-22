import type { Store } from "@/data/racks";
import { openingHoursSpecification } from "@/lib/hours";

/** Production host. Canonicals, structured data, robots and the sitemap all use it. */
export const SITE_ORIGIN = "https://www.racksthrift.com";

export function canonicalHref(path: string) {
  if (path === "/" || path === "") return `${SITE_ORIGIN}/`;
  return `${SITE_ORIGIN}${path.startsWith("/") ? path : `/${path}`}`;
}

export function seoHead(opts: {
  title: string;
  description: string;
  path: string;
  jsonLd?: unknown[];
  noindex?: boolean;
}) {
  return {
    meta: [
      { title: opts.title },
      { name: "description", content: opts.description },
      ...(opts.noindex ? [{ name: "robots", content: "noindex, follow" }] : []),
    ],
    links: [{ rel: "canonical", href: canonicalHref(opts.path) }],
    scripts: (opts.jsonLd ?? []).map((data) => ({
      type: "application/ld+json",
      children: JSON.stringify(data),
    })),
  };
}

export function itemListLd(name: string, path: string, places: Store[]) {
  const rows = places.filter((place) => !place.closed);
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name,
    url: canonicalHref(path),
    numberOfItems: rows.length,
    itemListElement: rows.map((place, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: place.name,
      url: canonicalHref(`/stores/${place.slug}`),
    })),
  };
}

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: canonicalHref(item.path),
    })),
  };
}

export function faqLd(pairs: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: pairs.map((pair) => ({
      "@type": "Question",
      name: pair.q,
      acceptedAnswer: { "@type": "Answer", text: pair.a },
    })),
  };
}

/** Trim to a search-snippet length at a word boundary. */
export function clip(text: string, max = 155) {
  if (text.length <= max) return text;
  const cut = text.slice(0, max - 1);
  return `${cut.slice(0, cut.lastIndexOf(" ")).replace(/[\s,;:.–-]+$/, "")}…`;
}

export function siteLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_ORIGIN}/#website`,
        name: "Racks",
        alternateName: ["Racks Thrift", "racksthrift.com"],
        url: `${SITE_ORIGIN}/`,
        publisher: { "@id": `${SITE_ORIGIN}/#organization` },
      },
      {
        "@type": "Organization",
        "@id": `${SITE_ORIGIN}/#organization`,
        name: "Racks",
        url: `${SITE_ORIGIN}/`,
        areaServed: "Memphis, Tennessee and the Mid-South",
      },
    ],
  };
}

export function storeLd(place: Store) {
  const zip = place.address.match(/\b(\d{5})$/)?.[1];
  const street = place.address.split(`, ${place.city},`)[0];
  const data: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": place.role === "dropoff" ? "LocalBusiness" : "Store",
    name: place.name,
    description: place.blurb,
    url: canonicalHref(`/stores/${place.slug}`),
    address: {
      "@type": "PostalAddress",
      streetAddress: street,
      addressLocality: place.city,
      addressRegion: place.state,
      ...(zip ? { postalCode: zip } : {}),
      addressCountry: "US",
    },
  };
  if (place.phone) data.telephone = place.phone;
  const hours = openingHoursSpecification(place.hours);
  if (!place.closed && hours.length > 0) data.openingHoursSpecification = hours;
  if (place.lat != null && place.lng != null) {
    data.geo = { "@type": "GeoCoordinates", latitude: place.lat, longitude: place.lng };
  }
  return data;
}
