export type FaqItem = { q: string; a: string };

/** Visible questions and answers. Pass the same rows to faqLd so the markup matches the page. */
export function Faq({ title, rows }: { title: string; rows: FaqItem[] }) {
  if (rows.length === 0) return null;
  return (
    <section className="mt-12 max-w-3xl">
      <h2 className="text-3xl text-fg">{title}</h2>
      <dl className="mt-4 space-y-5">
        {rows.map((row) => (
          <div key={row.q}>
            <dt className="text-lg text-fg">{row.q}</dt>
            <dd className="mt-1 text-muted">{row.a}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
