"use client";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X, Mail } from "lucide-react";
const nav = [
  { href: "/services", label: "Services" },
  { href: "/specialties", label: "Specialties" },
  { href: "/pricing", label: "Pricing" },
  { href: "/why-optirev", label: "Why OptiRev" },
  { href: "/resources", label: "Resources" },
  { href: "/faq", label: "FAQ" },
  { href: "/contact", label: "Contact" },
];
export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur shadow-sm">
      <div className="bg-deep text-white text-xs sm:text-sm">
        <div className="mx-auto max-w-7xl px-4 py-2 flex flex-wrap gap-2 items-center justify-between">
          <span>Medical billing for independent practices across the USA</span>
          <a className="inline-flex items-center gap-1 hover:text-teal-brand" href="mailto:contact@optirevhealthcare.com"><Mail size={14} aria-hidden /> contact@optirevhealthcare.com</a>
        </div>
      </div>
      <div className="mx-auto max-w-7xl px-4 py-3 flex items-center justify-between gap-4">
        <Link href="/" aria-label="OptiRev Healthcare home" className="shrink-0">
          <Image src="/images/optirev-logo.svg" alt="OptiRev Healthcare logo" width={214} height={103} className="h-12 sm:h-14 w-auto" priority />
        </Link>
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-6 font-medium">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} aria-current={pathname.startsWith(n.href) ? "page" : undefined}
              className={pathname.startsWith(n.href) ? "text-teal-brand" : "text-navy hover:text-teal-brand"}>{n.label}</Link>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <Link href="/free-ar-review" className="hidden sm:inline-block rounded-full bg-teal-brand px-5 py-2.5 font-semibold text-white hover:bg-navy transition">Free AR Review</Link>
          <button className="lg:hidden p-2 text-navy" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>
      {open && (
        <nav aria-label="Mobile navigation" className="lg:hidden border-t px-4 py-4 flex flex-col gap-3 font-medium bg-white">
          {nav.map((n) => <Link key={n.href} href={n.href} onClick={() => setOpen(false)} className="text-navy py-1">{n.label}</Link>)}
          <Link href="/free-ar-review" onClick={() => setOpen(false)} className="rounded-full bg-teal-brand px-5 py-3 text-center font-semibold text-white">Free AR Review</Link>
        </nav>
      )}
    </header>
  );
}
