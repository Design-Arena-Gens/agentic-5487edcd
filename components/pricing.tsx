const tiers = [
  {
    name: "Launch Studio",
    price: "$2400",
    cadence: "per cohort",
    description:
      "Perfect for emerging innovators exploring their first global challenge.",
    highlights: [
      "12-week personalized pathway",
      "Weekly mentor labs",
      "AI learning companion",
      "Impact showcase"
    ]
  },
  {
    name: "Catalyst Fellowship",
    price: "$4200",
    cadence: "per cohort",
    description:
      "For learners ready to accelerate with advanced capstones and global mentorship.",
    highlights: [
      "Everything in Launch Studio",
      "Dedicated mentor coach",
      "Industry residency week",
      "University admissions portfolio"
    ],
    featured: true
  },
  {
    name: "Summit Collective",
    price: "Custom",
    cadence: "",
    description:
      "Designed for schools and organizations launching bespoke learning labs.",
    highlights: [
      "Co-created curriculum design",
      "Educator training",
      "Impact measurement lab",
      "Global showcase experience"
    ]
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="bg-slate-950 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
            Programs & Pricing
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Invest in future-ready confidence
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Flexible tuition plans and scholarships available for mission-driven
            learners.
          </p>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {tiers.map((tier) => (
            <div
              key={tier.name}
              className={`relative flex h-full flex-col gap-6 rounded-3xl border border-white/10 p-8 text-left shadow-2xl ${
                tier.featured
                  ? "bg-gradient-to-br from-primary-600/30 via-primary-500/10 to-slate-950"
                  : "bg-white/5"
              }`}
            >
              {tier.featured && (
                <span className="absolute right-6 top-6 rounded-full bg-accent-500/80 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-white">
                  Most Popular
                </span>
              )}
              <div>
                <h3 className="text-2xl font-semibold text-white">{tier.name}</h3>
                <p className="mt-2 text-sm text-slate-300">{tier.description}</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-white">{tier.price}</p>
                <p className="text-xs uppercase tracking-[0.3em] text-slate-500">
                  {tier.cadence}
                </p>
              </div>
              <ul className="grid gap-3 text-sm text-slate-200">
                {tier.highlights.map((item) => (
                  <li key={item} className="flex items-center gap-3">
                    <span className="inline-flex h-2 w-2 rounded-full bg-primary-300" />
                    {item}
                  </li>
                ))}
              </ul>
              <button className="mt-auto inline-flex items-center justify-center rounded-full border border-white/10 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:border-primary-400/50 hover:bg-primary-500/20">
                {tier.featured ? "Apply for Fellowship" : "Talk to Our Team"}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
