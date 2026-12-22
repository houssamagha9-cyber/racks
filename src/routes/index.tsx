import { createFileRoute, Link } from "@tanstack/react-router";
import { SearchForm } from "@/components/site/search-form";
import { Shell } from "@/components/site/shell";
import { PlaceGrid } from "@/components/site/place-card";
import { cityHeading } from "@/lib/city-seo";
import { cities, fits, openStores, stores } from "@/data/racks";
import { Faq } from "@/components/site/faq";
import { PlateImage } from "@/components/site/plate-image";
import { faqLd, itemListLd, seoHead, siteLd } from "@/lib/seo";

const HOME_FAQ = [
  {
    q: "Is there a Goodwill outlet in Memphis?",
    a: "Yes. The Goodwill Hickory Hill Outlet opened December 17, 2026 at 3700 Hickory Hill Rd, Memphis, TN 38115. It is open Monday–Saturday 9am–6pm and Sunday 10am–6pm. It replaced the Hernando outlet, which closed December 11.",
  },
  {
    q: "Which Memphis thrift stores are open on Sunday?",
    a: "The Goodwill stores and AMVETS are open Sunday 10am–6pm, and City Thrift is open noon–7pm. Flashback, Second Kiss Vintage, and Blue Suede Vintage open Sunday afternoon. Habitat ReStore, the Salvation Army, Blues City Thrift, Legacy Thrift, and Repeat Boutique are closed Sunday.",
  },
  {
    q: "Where can I find used furniture in Memphis?",
    a: "Habitat ReStore on Winchester Road and in Collierville, City Thrift on Summer Avenue, Legacy Thrift on Macon Road, Blues City Thrift on Quince Road, Repeat Boutique on Summer Avenue, and Flashback on Central Avenue all carry furniture.",
  },
  {
    q: "Does Racks list donation drop-offs as thrift stores?",
    a: "No. A location that only takes donations is on the donation page, not in the store list.",
  },
];

export const Route = createFileRoute("/")({
  component: Home,
  head: () =>
    seoHead({
      title: "Thrift Stores in Memphis, TN & the Mid-South: Hours | Racks",
      description:
        "Find thrift stores in Memphis, Southaven, Collierville and nearby towns. Addresses, hours, Sunday openings, furniture, and where to donate.",
      path: "/",
      jsonLd: [
        itemListLd(
          "Thrift stores to start with in Memphis and the Mid-South",
          "/",
          openStores().filter((item) => item.pick),
        ),
        faqLd(HOME_FAQ),
        siteLd(),
      ],
    }),
});

function Home() {
  const picks = openStores().filter((item) => item.pick);
  const closed = stores.find((item) => item.slug === "goodwill-austin-peay");
  return (
    <Shell>
      <section className="mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-10 lg:grid-cols-2 lg:py-16">
        <div>
          <p className="text-sm text-brass">Memphis · Southaven · the Mid-South</p>
          <h1 className="mt-3 text-5xl text-fg sm:text-6xl">Thrift stores in Memphis and the Mid-South</h1>
          <p className="mt-4 max-w-xl text-lg text-muted">
            Addresses and hours for {openStores().length} thrift, vintage, and resale shops. See what is open now, what
            opens Sunday, and who has furniture. Donation-only centers are kept on their own list.
          </p>
          <div className="mt-6">
            <SearchForm />
          </div>
          <Link to="/open" className="mt-4 inline-flex min-h-11 items-center text-brass">
            What’s open right now
          </Link>
        </div>
        <figure className="overflow-hidden rounded-lg border border-line">
          <PlateImage
            src="/media/loft.jpg"
            alt="Illustration: a brick warehouse interior, not a specific thrift store"
            sizes="(min-width: 1024px) 550px, 100vw"
            eager
            className="frame-photo w-full object-cover"
          />
          <figcaption className="px-4 py-3 text-sm text-muted">
            Illustration, not a photograph of a listed shop.
          </figcaption>
        </figure>
      </section>
      <section className="mx-auto w-full max-w-6xl px-5">
        <div className="rounded-lg border border-brass bg-surface p-5">
          <h2 className="text-2xl text-fg">New: Goodwill opened an outlet in Hickory Hill</h2>
          <p className="mt-2 max-w-3xl text-muted">
            It opened December 17, 2026 at 3700 Hickory Hill Road, seven days a week. The Hernando outlet closed
            December 11.{" "}
            <Link to="/stores/$slug" params={{ slug: "goodwill-hickory-hill-outlet" }} className="text-brass">
              Outlet address and hours
            </Link>
            .
          </p>
        </div>
      </section>
      {closed ? (
        <p className="mx-auto mt-8 w-full max-w-6xl px-5 text-sm text-muted">
          Do not drive to {closed.address}. Goodwill marks {closed.name} permanently closed.{" "}
          <Link to="/stores/$slug" params={{ slug: closed.slug }} className="text-brass">
            Read the note
          </Link>
          .
        </p>
      ) : null}
      <section className="mx-auto w-full max-w-6xl px-5 py-12">
        <div className="flex items-end justify-between gap-4">
          <h2 className="text-3xl text-fg">Thrift stores by city</h2>
          <Link to="/cities" className="text-sm text-brass">
            All cities
          </Link>
        </div>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {cities.map((city) => (
            <li key={city.slug}>
              <Link
                to="/cities/$slug"
                params={{ slug: city.slug }}
                className="block min-h-11 rounded-lg border border-line bg-surface px-4 py-4 hover:border-brass"
              >
                <span className="text-xl text-fg">{cityHeading(city)}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto w-full max-w-6xl px-5 pb-4">
        <h2 className="text-3xl text-fg">Find what you need</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          {fits.map((fit) => (
            <li key={fit.slug}>
              <Link
                to="/fits/$slug"
                params={{ slug: fit.slug }}
                className="block rounded-lg border border-line px-4 py-4 hover:border-brass"
              >
                <span className="text-xl text-fg">{fit.heading}</span>
                <span className="mt-1 block text-sm text-muted">{fit.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
      <section className="mx-auto w-full max-w-6xl px-5 py-8">
        <h2 className="text-3xl text-fg">Goodwill, Habitat, and vintage</h2>
        <ul className="mt-6 grid gap-3 sm:grid-cols-2">
          <li>
            <Link to="/chains/$slug" params={{ slug: "goodwill" }} className="block rounded-lg border border-line px-4 py-4 hover:border-brass">
              <span className="text-xl text-fg">Goodwill shops</span>
              <span className="mt-1 block text-sm text-muted">Retail doors only. Drop-offs are a different list.</span>
            </Link>
          </li>
          <li>
            <Link to="/chains/$slug" params={{ slug: "habitat" }} className="block rounded-lg border border-line px-4 py-4 hover:border-brass">
              <span className="text-xl text-fg">Habitat ReStore</span>
              <span className="mt-1 block text-sm text-muted">Closed Sunday and Monday. Furniture and supplies.</span>
            </Link>
          </li>
          <li>
            <Link to="/chains/$slug" params={{ slug: "vintage" }} className="block rounded-lg border border-line px-4 py-4 hover:border-brass">
              <span className="text-xl text-fg">Vintage</span>
              <span className="mt-1 block text-sm text-muted">Three Midtown doors. Two are not walk-in all week.</span>
            </Link>
          </li>
          <li>
            <Link to="/fits/$slug" params={{ slug: "kids" }} className="block rounded-lg border border-line px-4 py-4 hover:border-brass">
              <span className="text-xl text-fg">Kids and toys</span>
              <span className="mt-1 block text-sm text-muted">Thrift stores that carry toys and kids’ things.</span>
            </Link>
          </li>
        </ul>
      </section>
      <section className="mx-auto w-full max-w-6xl px-5 py-12">
        <h2 className="text-3xl text-fg">Start here</h2>
        <div className="mt-6">
          <PlaceGrid places={picks} />
        </div>
      </section>
      <div className="mx-auto w-full max-w-6xl px-5 pb-12">
        <Faq title="Common questions" rows={HOME_FAQ} />
      </div>
    </Shell>
  );
}
