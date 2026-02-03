import Link from "next/link";

const footerLinks = [
  {
    title: "Programs",
    items: [
      { label: "Future-Ready Labs", href: "#programs" },
      { label: "Global Mentorship", href: "#curriculum" },
      { label: "Career Studio", href: "#impact" }
    ]
  },
  {
    title: "Company",
    items: [
      { label: "About", href: "#" },
      { label: "Impact Report", href: "#impact" },
      { label: "Careers", href: "#" }
    ]
  },
  {
    title: "Support",
    items: [
      { label: "Help Center", href: "#" },
      { label: "Contact", href: "#cta" },
      { label: "Terms & Privacy", href: "#" }
    ]
  }
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-950/90">
      <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 md:grid-cols-4">
        <div className="space-y-4">
          <div className="flex items-center gap-2">
            <span className="relative flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 via-primary-400 to-accent-400 text-white shadow-md">
              AL
            </span>
            <span className="text-lg font-semibold">Arcadia Learning</span>
          </div>
          <p className="text-sm text-slate-400">
            Personalized learning journeys that combine AI tutors, global
            mentorship, and project-based challenges to prepare students for the
            future of work.
          </p>
        </div>
        {footerLinks.map((section) => (
          <div key={section.title} className="space-y-4">
            <h4 className="text-sm font-semibold uppercase tracking-widest text-slate-300">
              {section.title}
            </h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {section.items.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="transition hover:text-primary-300"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-white/5 py-6">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-xs text-slate-500 md:flex-row">
          <p>© {new Date().getFullYear()} Arcadia Learning. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="#" className="transition hover:text-primary-300">
              LinkedIn
            </Link>
            <Link href="#" className="transition hover:text-primary-300">
              Twitter
            </Link>
            <Link href="#" className="transition hover:text-primary-300">
              Newsletter
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
