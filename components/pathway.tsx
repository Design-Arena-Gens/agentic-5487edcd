import Image from "next/image";

const milestones = [
  {
    phase: "Ignite",
    duration: "Weeks 1-4",
    focus: "Discover passions, define learning goals, co-design roadmaps.",
    outcomes: ["Learning profile", "Mentor pairing", "Launch challenge"]
  },
  {
    phase: "Accelerate",
    duration: "Weeks 5-12",
    focus:
      "Deep skill development through AI-guided sprints and mentor studios.",
    outcomes: ["Prototype portfolio", "Industry feedback", "Peer showcase"]
  },
  {
    phase: "Launch",
    duration: "Weeks 13-16",
    focus: "Real-world capstone with impact measurement and public pitch.",
    outcomes: ["Impact narrative", "Capstone launch", "Career story"]
  }
];

export function Pathway() {
  return (
    <section
      id="curriculum"
      className="relative overflow-hidden bg-slate-950 py-24 md:py-32"
    >
      <div className="absolute inset-0 bg-gradient-to-tr from-primary-500/10 via-slate-950 to-slate-950" />
      <div className="relative mx-auto grid max-w-6xl gap-16 px-6 md:grid-cols-[1.1fr_0.9fr] md:items-center">
        <div className="space-y-8">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
            Learning Pathways
          </p>
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Curated journeys that adapt to each learner&apos;s momentum
          </h2>
          <p className="text-lg text-slate-300">
            Every Arcadia cohort blends immersive storytelling, human mentorship,
            and AI-powered adaptivity. Learners progress through personalized
            cycles that build mastery, confidence, and purpose.
          </p>
          <div className="grid gap-6">
            {milestones.map((milestone) => (
              <div
                key={milestone.phase}
                className="rounded-2xl border border-white/10 bg-white/5 p-6 shadow-lg"
              >
                <div className="flex items-center justify-between text-sm text-primary-200">
                  <span className="font-semibold uppercase tracking-[0.3em]">
                    {milestone.phase}
                  </span>
                  <span className="rounded-full bg-primary-500/20 px-3 py-1 text-xs text-primary-100">
                    {milestone.duration}
                  </span>
                </div>
                <p className="mt-4 text-base text-white">{milestone.focus}</p>
                <ul className="mt-4 flex flex-wrap gap-2 text-xs text-slate-300">
                  {milestone.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="rounded-full border border-primary-500/30 bg-primary-500/10 px-3 py-1"
                    >
                      {outcome}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="relative flex flex-col gap-6 rounded-3xl border border-white/10 bg-slate-900/40 p-8 shadow-2xl">
          <div className="relative h-64 overflow-hidden rounded-2xl">
            <Image
              src="https://images.unsplash.com/photo-1523580846011-d3a5bc25702b?auto=format&fit=crop&w=1200&q=80"
              alt="Students collaborating on laptops"
              fill
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-slate-950/50 via-transparent to-slate-950/30" />
            <div className="absolute bottom-6 left-6 space-y-1">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-200">
                Mentor Lab
              </p>
              <p className="text-lg font-semibold text-white">
                Climate Resilience Hackathon
              </p>
            </div>
          </div>
          <div className="rounded-2xl border border-primary-500/20 bg-primary-500/10 p-6">
            <p className="text-sm text-primary-100">
              “Our daughter now leads design sprints and presents confidently to
              international mentors. Arcadia helped her discover who she wants to
              become.”
            </p>
            <p className="mt-4 text-xs uppercase tracking-[0.3em] text-primary-200">
              Parent, Singapore
            </p>
          </div>
          <div className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-white/5 p-6 text-sm text-slate-300">
            <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-slate-400">
              <span>Weekly Focus</span>
              <span>Arcadia AI</span>
            </div>
            <div className="flex items-center justify-between">
              <span>Systems Thinking</span>
              <span className="rounded-full bg-primary-500/20 px-3 py-1 text-xs text-primary-200">
                +18% Growth
              </span>
            </div>
            <div className="h-2 w-full rounded-full bg-slate-800">
              <div className="h-full w-3/4 rounded-full bg-gradient-to-r from-primary-500 to-accent-500" />
            </div>
            <p className="text-xs text-slate-500">
              Action step: Explore biomimicry case studies to stretch creative thinking.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
