"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";

const floatingItems = [
  { label: "AI Mentor", x: "-10%", y: "30%", delay: 0.4 },
  { label: "Global Cohorts", x: "60%", y: "20%", delay: 1.1 },
  { label: "Career Studio", x: "70%", y: "65%", delay: 1.8 }
];

export function Hero() {
  return (
    <section
      id="top"
      className="relative isolate overflow-hidden bg-slate-950 pb-24 pt-20 md:pb-32 md:pt-28"
    >
      <div className="absolute inset-0 bg-grid-radial opacity-60" />
      <div className="absolute left-1/2 top-20 h-96 w-96 -translate-x-1/2 rounded-full bg-glow-primary blur-3xl" />

      <div className="noise-bg">
        <div className="mx-auto flex max-w-6xl flex-col items-center gap-12 px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col items-center text-center"
          >
            <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.3em] text-slate-200">
              Future-Proof Learning
            </span>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight text-white sm:text-5xl md:text-6xl">
              Transform curious minds into{" "}
              <span className="bg-gradient-to-r from-primary-300 via-primary-200 to-accent-200 bg-clip-text text-transparent">
                world-shaping problem solvers
              </span>
            </h1>
            <p className="mt-6 max-w-2xl text-lg text-slate-300 md:text-xl">
              Arcadia Learning combines adaptive AI tutors, live global mentors,
              and real-world projects so every learner masters future-ready
              skills with confidence.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row">
              <Button size="lg">Book a Discovery Call</Button>
              <Button variant="ghost" size="lg">
                Download Program Deck
              </Button>
            </div>
          </motion.div>

          <div className="relative flex w-full flex-col items-center gap-6 rounded-3xl border border-white/10 bg-white/5/10 p-10 text-left shadow-xl backdrop-blur">
            <div className="grid w-full gap-6 md:grid-cols-2">
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">
                  Personalized Pathways
                </h3>
                <p className="text-sm text-slate-300">
                  AI curates micro-learning adventures that adapt to each
                  learner’s pace, passions, and goals. Track real-time progress
                  as skills evolve.
                </p>
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-semibold text-white">
                  Real-World Launchpads
                </h3>
                <p className="text-sm text-slate-300">
                  Collaborate with global peers on industry challenges, build a
                  portfolio, and pitch to mentors from leading innovation hubs.
                </p>
              </div>
            </div>
            <div className="relative h-60 w-full rounded-2xl border border-white/10 bg-slate-900/60 p-6">
              <div className="grid h-full w-full grid-cols-2 gap-6">
                <div className="flex flex-col justify-between rounded-xl bg-slate-900/40 p-4">
                  <div>
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                      Learning Sprint
                    </p>
                    <p className="mt-2 text-xl font-semibold text-white">
                      Space Habitat Design Challenge
                    </p>
                    <p className="mt-3 text-sm text-slate-400">
                      Learners co-create sustainable habitats with NASA mentors.
                    </p>
                  </div>
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <div>
                      <p>Mentor: A. Chen</p>
                      <p>Focus: Systems Thinking</p>
                    </div>
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-tr from-primary-500 to-accent-400 text-white">
                      92%
                    </div>
                  </div>
                </div>
                <div className="grid gap-4">
                  <div className="flex h-full flex-col rounded-xl bg-slate-900/40 p-4">
                    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                      AI Mentor Snapshot
                    </p>
                    <p className="mt-2 text-sm text-slate-300">
                      “Let’s prototype how oxygen cycles through your design.
                      What assumptions can we test tomorrow?”
                    </p>
                    <div className="mt-auto flex items-center gap-3 text-xs text-slate-500">
                      <span>Adaptive Focus</span>
                      <span className="inline-flex items-center gap-2 rounded-full bg-primary-500/20 px-3 py-1 text-primary-200">
                        Critical Thinking ↑
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-slate-900/40 p-4 text-sm text-slate-400">
                    <div>
                      <p>Upcoming Mentor Lab</p>
                      <p className="text-white">Design for Planetary Health</p>
                    </div>
                    <div className="rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-widest text-white">
                      Live · 18h
                    </div>
                  </div>
                </div>
              </div>
              {floatingItems.map((item) => (
                <motion.div
                  key={item.label}
                  className="absolute hidden rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-slate-200 md:block"
                  style={{ left: item.x, top: item.y }}
                  animate={{ y: ["0%", "-12%", "0%"] }}
                  transition={{
                    duration: 6,
                    repeat: Infinity,
                    delay: item.delay
                  }}
                >
                  {item.label}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
