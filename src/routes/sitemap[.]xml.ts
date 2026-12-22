import { createFileRoute } from "@tanstack/react-router";
import { chains, cities, fits, loops, stores } from "@/data/racks";
import { canonicalHref } from "@/lib/seo";

/** Change this only when page content really changes. Google ignores dates that move for no reason. */
const LAST_CONTENT_UPDATE = "2026-12-22";

function paths() {
  const urls = [
    "/",
    "/open",
    "/map",
    "/cities",
    "/fits",
    "/chains",
    "/loops",
    "/stores",
    "/privacy",
  ];
  for (const city of cities) urls.push(`/cities/${city.slug}`);
  for (const fit of fits) urls.push(`/fits/${fit.slug}`);
  for (const chain of chains) urls.push(`/chains/${chain.slug}`);
  for (const loop of loops) urls.push(`/loops/${loop.slug}`);
  for (const store of stores) {
    // Closed shops stay: people still search the old address. Closed drop-offs do not.
    if (!store.closed || store.role === "shop") urls.push(`/stores/${store.slug}`);
  }
  return urls;
}

export const Route = createFileRoute("/sitemap.xml")({
  server: {
    handlers: {
      GET: async () => {
        const body = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths()
  .map((path) => `  <url><loc>${canonicalHref(path)}</loc><lastmod>${LAST_CONTENT_UPDATE}</lastmod></url>`)
  .join("\n")}
</urlset>
`;
        return new Response(body, {
          headers: {
            "content-type": "application/xml; charset=utf-8",
            "cache-control": "public, max-age=3600",
          },
        });
      },
    },
  },
});
