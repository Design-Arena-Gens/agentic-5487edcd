import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <section id="cta" className="relative isolate overflow-hidden bg-slate-950 py-24">
      <div className="absolute inset-0 bg-gradient-to-br from-primary-500/20 via-slate-950 to-slate-950" />
      <div className="absolute left-1/2 top-16 h-96 w-96 -translate-x-1/2 rounded-full bg-glow-primary blur-3xl" />

      <div className="relative mx-auto max-w-4xl space-y-8 px-6 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
          Your next cohort awaits
        </p>
        <h2 className="text-3xl font-bold text-white md:text-4xl">
          Let&apos;s design the learning experience your students will brag about
        </h2>
        <p className="text-lg text-slate-300">
          Book a 30-minute discovery session to explore Arcadia Learning for your
          family or organization. Every conversation includes a custom roadmap and
          scholarship guidance.
        </p>
        <div className="flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button size="lg">Schedule Discovery Call</Button>
          <Button variant="ghost" size="lg">
            Explore Sample Curriculum
          </Button>
        </div>
      </div>
    </section>
  );
}
