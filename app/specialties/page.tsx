import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { specialties } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { PageHero, CtaBand } from "@/components/ui";
export const metadata = pageMeta("Specialty Medical Billing", "Specialty-focused medical billing for US practices: family medicine, cardiology, orthopedics, behavioral health, pediatrics, surgery, urgent care and more.", "/specialties");
export default function Specialties() {
  return (<>
    <PageHero eyebrow="Specialties" title="Billing that understands your specialty" text="Cardiology does not deny for the same reasons pediatrics does. Coding rules, authorization habits, and payer quirks differ by specialty, so our workflows do too." />
    <section className="mx-auto max-w-7xl px-4 py-16 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
      {specialties.map(s => (
        <Link key={s.slug} href={`/specialties/${s.slug}`} className="rounded-3xl border p-6 hover:shadow-lg transition group bg-white">
          <h2 className="font-bold text-navy group-hover:text-teal-brand">{s.name}</h2>
          <p className="mt-2 text-sm text-slate-600 leading-6">{s.focus}</p>
          <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-brand">Specialty billing <ArrowRight size={15} aria-hidden /></span>
        </Link>
      ))}
    </section>
    <CtaBand />
  </>);
}
