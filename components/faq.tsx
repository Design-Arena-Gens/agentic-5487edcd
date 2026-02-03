const faqs = [
  {
    question: "Who is Arcadia Learning designed for?",
    answer:
      "Learners aged 12-18 who crave agency, global collaboration, and real-world impact. We partner with families and schools to co-design the right pathway."
  },
  {
    question: "How do AI mentors collaborate with humans?",
    answer:
      "Arcadia AI provides personalized prompts, reflective questions, and skill analytics, while live mentors host weekly studios and provide narrative feedback."
  },
  {
    question: "Can we join from anywhere?",
    answer:
      "Yes—Arcadia cohorts are fully global with synchronous mentor labs across time zones and asynchronous studio challenges to keep momentum between sessions."
  },
  {
    question: "What is the time commitment?",
    answer:
      "Learners invest 6-8 hours per week in design sprints, mentor labs, and reflection circles. Families receive monthly impact reviews and strategic guidance."
  }
];

export function FAQ() {
  return (
    <section
      id="faq"
      className="bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 py-24"
    >
      <div className="mx-auto max-w-5xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-primary-200">
            FAQ
          </p>
          <h2 className="mt-4 text-3xl font-bold text-white md:text-4xl">
            Answers to your first questions
          </h2>
        </div>
        <div className="mt-12 grid gap-6">
          {faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-2xl border border-white/10 bg-white/5 p-8"
            >
              <h3 className="text-lg font-semibold text-white">{faq.question}</h3>
              <p className="mt-3 text-sm text-slate-300">{faq.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
