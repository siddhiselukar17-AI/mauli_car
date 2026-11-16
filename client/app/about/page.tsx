 export default function About() {
  return (
    <div className="mx-auto max-w-4xl px-5 py-20 lg:px-8">
      <p className="text-xs font-bold uppercase tracking-[.2em] text-rust">
        Our standard
      </p>
      <h1 className="mt-4 max-w-3xl font-display text-6xl font-bold leading-[.95] tracking-[-.05em]">
        Good commerce starts with being clear about what you know.
      </h1>
      <p className="mt-8 max-w-2xl text-lg leading-8 text-black/60">
        Forge & Form is an independent automotive parts storefront concept. The
        current catalogue is seeded demo content while the inventory connection
        is defined.
      </p>
      <div className="mt-14 grid gap-6 sm:grid-cols-3">
        {[
          [
            "01",
            "No invented fitment",
            "If we do not have vehicle compatibility data, we say so.",
          ],
          [
            "02",
            "Useful product context",
            "Parts should be easy to understand before they reach the basket.",
          ],
          [
            "03",
            "Built to connect",
            "The product source can change without rebuilding the customer experience.",
          ],
        ].map(([n, t, d]) => (
          <div key={n} className="rounded-2xl bg-white p-6">
            <p className="font-display text-3xl font-bold text-rust">{n}</p>
            <h2 className="mt-8 font-display text-xl font-bold">{t}</h2>
            <p className="mt-3 text-sm leading-6 text-black/55">{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
