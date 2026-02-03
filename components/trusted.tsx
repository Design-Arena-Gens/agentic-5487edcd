const partners = [
  "MIT Sandbox",
  "UNICEF Innovation",
  "Singularity Academy",
  "Code for All",
  "World Bank Labs",
  "Google for Education"
];

export function TrustedBy() {
  return (
    <section className="border-y border-white/10 bg-slate-950">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-6 py-16 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
          Trusted by innovation leaders
        </p>
        <div className="flex w-full flex-wrap items-center justify-center gap-6 text-slate-500 md:gap-12">
          {partners.map((partner) => (
            <span
              key={partner}
              className="text-sm font-semibold uppercase tracking-widest md:text-base"
            >
              {partner}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
