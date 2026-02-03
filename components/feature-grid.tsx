"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/cn";

const features = [
  {
    title: "AI-Augmented Tutoring",
    description:
      "Adaptive AI mentors personalize every learning sprint and generate insights for families and educators.",
    points: ["Daily nudges", "Skill analytics", "1:1 reflections"],
    accent: "from-primary-500 via-primary-400 to-primary-200"
  },
  {
    title: "Global Mentor Network",
    description:
      "Weekly labs with experts from NASA, IDEO, and UNICEF guiding learners through real-world challenges.",
    points: ["Live workshops", "Project critiques", "Career storytelling"],
    accent: "from-accent-500 via-primary-400 to-primary-200"
  },
  {
    title: "Portfolio-Ready Projects",
    description:
      "Learners ship capstone projects addressing SDGs, climate action, and emerging technologies.",
    points: ["Design reviews", "Impact metrics", "Launch showcase"],
    accent: "from-primary-500 via-accent-400 to-accent-200"
  }
];

export function FeatureGrid() {
  return (
    <section id="programs" className="bg-slate-950 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold text-white md:text-4xl">
            A new architecture for human-centered learning
          </h2>
          <p className="mt-4 text-lg text-slate-300">
            Arcadia Learning fuses intelligent personalization, global
            mentorship, and project-based mastery to unlock every learner’s
            potential.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.div
              key={feature.title}
              className={cn(
                "group relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 text-left shadow-xl transition",
                "hover:border-primary-400/40 hover:shadow-primary-500/20"
              )}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
            >
              <div
                className={cn(
                  "absolute -top-32 right-[-80px] h-48 w-48 rounded-full bg-gradient-to-br opacity-10 blur-2xl transition duration-700",
                  `from-primary-500 via-primary-200 to-slate-100`,
                  `group-hover:opacity-30`
                )}
              />
              <h3 className="text-2xl font-semibold text-white">
                {feature.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-slate-300">
                {feature.description}
              </p>
              <ul className="mt-6 grid gap-2 text-sm text-primary-200">
                {feature.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2"
                  >
                    <span className="h-2 w-2 rounded-full bg-primary-300" />
                    {point}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
