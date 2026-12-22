import { dropsInCity, storesInCity, type City, type Store } from "@/data/racks";
import { clip } from "@/lib/seo";

const STATE_CODE: Record<string, string> = { Tennessee: "TN", Mississippi: "MS" };

export function cityLabel(city: City) {
  return `${city.name}, ${STATE_CODE[city.state] ?? city.state}`;
}

export function cityHeading(city: City) {
  return storesInCity(city.slug).length
    ? `Thrift stores in ${cityLabel(city)}`
    : `Where to donate clothes in ${cityLabel(city)}`;
}

export function cityTitle(city: City) {
  return storesInCity(city.slug).length
    ? `Thrift Stores in ${cityLabel(city)}: Addresses & Hours | Racks`
    : `Where to Donate Clothes in ${cityLabel(city)} | Racks`;
}

function names(rows: Store[]) {
  const list = rows.map((row) => row.name);
  if (list.length < 2) return list.join("");
  return `${list.slice(0, -1).join(", ")} and ${list[list.length - 1]}`;
}

export function cityDescription(city: City) {
  const shops = storesInCity(city.slug);
  const drops = dropsInCity(city.slug);
  if (shops.length > 3) {
    return `${shops.length} thrift, vintage and resale stores in ${cityLabel(city)} with addresses and hours. See who opens Sunday, who has furniture, and where to donate.`;
  }
  if (shops.length > 0) {
    return clip(`Addresses, hours and Sunday openings for ${names(shops)} in ${cityLabel(city)}, plus where to donate.`);
  }
  return clip(
    `${drops.length === 1 ? "The Goodwill donation center" : `${drops.length} Goodwill donation centers`} in ${cityLabel(city)} with addresses and hours, plus the nearest thrift stores to shop.`,
  );
}

/** Answers are built from the listings, so they change when a listing does. */
export function cityFaq(city: City) {
  const shops = storesInCity(city.slug);
  const drops = dropsInCity(city.slug);
  const label = cityLabel(city);
  const rows: { q: string; a: string }[] = [];

  if (shops.length > 0) {
    const sunday = shops.filter((shop) => shop.sunday === "yes");
    rows.push({
      q: `Which thrift stores in ${label} are open on Sunday?`,
      a: sunday.length
        ? `${sunday.map((shop) => shop.name).join(", ")}. Check each listing for its Sunday hours.`
        : `None of the ${label} stores on this list print Sunday hours.`,
    });
  }

  const goodwill = shops.filter((shop) => shop.name.startsWith("Goodwill"));
  rows.push({
    q: `Is there a Goodwill store in ${label}?`,
    a: goodwill.length
      ? `Yes. ${goodwill.map((shop) => `${shop.name}: ${shop.address} (${shop.hours})`).join(". ")}.`
      : `No Goodwill store is listed inside ${city.name}.${drops.length ? " The Goodwill locations here only take donations." : ""}`,
  });

  const furniture = shops.filter((shop) => shop.furniture === "yes");
  if (furniture.length > 0) {
    rows.push({
      q: `Where can I buy used furniture in ${label}?`,
      a: `${furniture.map((shop) => shop.name).join(", ")}. Stock changes daily, so call first if you need a particular piece.`,
    });
  }

  const give = [...drops, ...shops.filter((shop) => shop.donation === "yes")];
  if (give.length > 0) {
    const shown = give.slice(0, 5);
    rows.push({
      q: `Where can I donate clothes and household goods in ${label}?`,
      a: `${shown.map((row) => `${row.name} (${row.address})`).join("; ")}.${give.length > shown.length ? ` ${give.length - shown.length} more are listed on this page.` : ""} What each place accepts differs. Habitat ReStore does not take clothing.`,
    });
  }
  return rows;
}
