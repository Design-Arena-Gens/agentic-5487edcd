"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";

const navigation = [
  { label: "Programs", href: "#programs" },
  { label: "Curriculum", href: "#curriculum" },
  { label: "Impact", href: "#impact" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" }
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
        <Link
          href="#top"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight"
        >
          <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 via-primary-400 to-accent-400 text-white shadow-md">
            AL
          </span>
          Arcadia Learning
        </Link>
        <nav className="hidden items-center gap-8 text-sm font-medium text-slate-200 md:flex">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="transition hover:text-white"
            >
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Button variant="ghost" className="hidden text-sm md:inline-flex">
            Log in
          </Button>
          <Button className="text-sm">Get Started</Button>
        </div>
      </div>
    </header>
  );
}
