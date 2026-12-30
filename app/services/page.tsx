import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { services } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { PageHero, CtaBand } from "@/components/ui";
export const metadata = pageMeta("Medical Billing & RCM Services", "Explore OptiRev services for US practices: medical billing, coding, RCM, credentialing, eligibility, denial management, AR recovery, and payment posting.", "/services");
export default function Services() {
  return (<>
    <PageHero eyebrow="Services" title="Revenue cycle services for US practices" text="Full-service RCM or the specific service your practice needs — inside your existing EHR, with a named account manager and monthly KPI reporting." />
    <section className="mx-auto max-w-7xl px-4 py-16 grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {services.map(s => (
        <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-3xl border p-7 hover:shadow-lg transition group bg-white">
          <h2 className="text-xl font-bold text-navy group-hover:text-teal-brand">{s.name}</h2>
          <p className="mt-2 font-medium text-slate-700">{s.tagline}</p>
          <p className="mt-3 text-sm text-slate-600 leading-6">{s.intro}</p>
          <span className="mt-5 inline-flex items-center gap-1 font-semibold text-teal-brand">View service <ArrowRight size={16} aria-hidden /></span>
        </Link>
      ))}
    </section>
    <CtaBand />
  </>);
}
