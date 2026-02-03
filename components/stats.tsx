const stats = [
  {
    value: "4.9 / 5",
    label: "Parent satisfaction",
    detail: "Across cohorts in 12 countries"
  },
  {
    value: "92%",
    label: "Capstone completion",
    detail: "Learners launch a real-world project"
  },
  {
    value: "3.4x",
    label: "Confidence lift",
    detail: "Measured across collaboration & creativity"
  },
  {
    value: "52",
    label: "Industry mentors",
    detail: "From NASA, IDEO, Google, UNICEF"
  }
];

export function Stats() {
  return (
    <section id="impact" className="bg-slate-950 py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto grid gap-12 rounded-3xl border border-white/10 bg-white/5 p-12 text-center shadow-2xl backdrop-blur md:grid-cols-2 md:text-left">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
              Impact Data
            </p>
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Measurable growth that accelerates with every cohort
            </h2>
            <p className="text-lg text-slate-300">
              We measure joy, mastery, and impact. Families see breakthroughs as
              learners craft solutions to climate, health, and civic challenges.
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-2xl border border-white/10 bg-slate-900/60 p-6"
              >
                <p className="text-3xl font-semibold text-white">{stat.value}</p>
                <p className="mt-2 text-sm font-medium uppercase tracking-[0.3em] text-slate-400">
                  {stat.label}
                </p>
                <p className="mt-3 text-xs text-slate-500">{stat.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
