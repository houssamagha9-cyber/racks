import { createFileRoute, Link } from "@tanstack/react-router";
import { Shell } from "@/components/site/shell";
import { seoHead } from "@/lib/seo";

export const Route = createFileRoute("/privacy")({
  head: () =>
    seoHead({
      title: "Privacy — Racks",
      description:
        "What Racks keeps in your browser, how visits are counted with Google Analytics, and how to opt out.",
      path: "/privacy",
    }),
  component: PrivacyPage,
});

const link = "text-fg underline underline-offset-4";

function PrivacyPage() {
  return (
    <Shell>
      <article className="mx-auto w-full max-w-3xl px-5 py-10">
        <p className="text-sm text-brass">Last updated December 13, 2026</p>
        <h1 className="mt-2 text-5xl text-fg">Privacy</h1>
        <div className="mt-6 space-y-4 text-muted">
          <p>
            Racks has no accounts and asks for no names, emails, or phone numbers. You can use every page without
            telling us who you are.
          </p>
          <h2 className="pt-4 text-3xl text-fg">What stays on your device</h2>
          <p>
            Your shortlist, compare picks, shops you add, pin previews, and correction notes are saved in this
            browser’s own storage. They are not sent to Racks. Clearing your browser data, or using a private window,
            removes them.
          </p>
          <h2 className="pt-4 text-3xl text-fg">How visits are counted</h2>
          <p>
            Racks uses Google Analytics to count visits: which pages are read, roughly where visitors come from, and
            what kind of device they use. Google Analytics sets cookies to tell a returning visitor from a new one.
            Racks does not use that data to show you personalized ads and does not sell it. Google’s handling of the
            data is described in its{" "}
            <a href="https://policies.google.com/technologies/partner-sites" className={link} rel="noopener">
              explanation of how Google uses data from sites that use its services
            </a>
            .
          </p>
          <p>
            To stop Google Analytics on every site, install Google’s{" "}
            <a href="https://tools.google.com/dlpage/gaoptout" className={link} rel="noopener">
              opt-out browser add-on
            </a>
            . Blocking cookies in your browser also works.
          </p>
          <h2 className="pt-4 text-3xl text-fg">Links to other sites</h2>
          <p>Store pages link to maps and to the stores’ own sites. Those sites have their own privacy rules.</p>
          <p>
            <Link to="/" className={link}>
              Back to the shops
            </Link>
          </p>
        </div>
      </article>
    </Shell>
  );
}
