import Image from "next/image";

const testimonials = [
  {
    name: "Maya Lopez",
    role: "Arcadia Fellow · Mexico City",
    quote:
      "Arcadia helped me see myself as a changemaker. I launched a social enterprise to recycle ocean plastics into wearable art.",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=256&q=80"
  },
  {
    name: "Jordan Williams",
    role: "Parent · Singapore",
    quote:
      "The mentors are world-class, but it’s the sense of belonging that transformed our son. He now leads teams fearlessly.",
    avatar:
      "https://images.unsplash.com/photo-1521579984206-527103c0b1d9?auto=format&fit=crop&w=256&q=80"
  },
  {
    name: "Lena Chen",
    role: "Mentor · IDEO Designer",
    quote:
      "Arcadia’s learners ask bold questions. Their capstones rival many startup pitches I’ve coached in Silicon Valley.",
    avatar:
      "https://images.unsplash.com/photo-1524504388940-1c0f7d20eaa0?auto=format&fit=crop&w=256&q=80"
  }
];

export function Testimonials() {
  return (
    <section className="bg-slate-950 py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
            Voices from Arcadia
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Stories of agency, discovery, and impact
          </h2>
        </div>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="flex h-full flex-col gap-6 rounded-3xl border border-white/10 bg-white/5 p-8 text-left shadow-xl"
            >
              <p className="text-sm leading-relaxed text-slate-300">
                {testimonial.quote}
              </p>
              <div className="flex items-center gap-4">
                <div className="relative h-12 w-12 overflow-hidden rounded-full border border-white/20">
                  <Image
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <div>
                  <p className="text-sm font-semibold text-white">
                    {testimonial.name}
                  </p>
                  <p className="text-xs uppercase tracking-[0.3em] text-slate-400">
                    {testimonial.role}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
