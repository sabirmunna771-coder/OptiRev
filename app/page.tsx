import Link from "next/link";
import { ArrowRight, ShieldCheck, MonitorSmartphone, UserCheck } from "lucide-react";
import { services, specialties, PHOTOS } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { CtaBand, Photo, SampleReport, TypicalMonth } from "@/components/ui";
import Faq from "@/components/Faq";
import { generalFaqs } from "@/lib/content";
export const metadata = pageMeta("Medical Billing Services for US Practices", "Medical billing, coding, credentialing and AR recovery for independent US practices, inside your existing EHR, named account manager, transparent KPI reporting, free AR & Aging Review.", "/");
const leaks = ["Coverage checked after the visit, when the denial is already baked in", "Modifier errors nobody feeds back to providers", "Claims that go out late, or never get followed up", "AR aging past 90 days while appeal deadlines pass", "A month-end report nobody explains"];
export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-br from-mist via-white to-teal-50">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-teal-brand font-semibold uppercase tracking-wide text-sm">Medical Billing • Coding • Credentialing • RCM</p>
            <h1 className="mt-3 text-4xl sm:text-5xl xl:text-6xl font-bold text-deep leading-tight">Get paid what you earned. Keep the EHR you have.</h1>
            <p className="mt-5 text-lg text-slate-600 leading-8">OptiRev Healthcare handles billing, coding, credentialing, and AR follow-up for independent US practices. We work inside your current system, check eligibility before visits, work denials with payer reference numbers logged, and sit down with you once a month to go through the numbers. You get a named account manager who knows your practice, not a support queue.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/free-ar-review" className="inline-flex items-center gap-2 rounded-full bg-teal-brand px-7 py-3.5 font-semibold text-white hover:bg-navy transition">Get My Free AR &amp; Aging Review <ArrowRight size={18} aria-hidden /></Link>
              <Link href="/pricing" className="rounded-full border border-navy px-7 py-3.5 font-semibold text-navy hover:bg-navy hover:text-white transition">See Pricing Models</Link>
            </div>
            <ul className="mt-8 space-y-2 text-slate-700">
              <li className="flex gap-2"><ShieldCheck className="text-teal-brand shrink-0" aria-hidden /> BAA signed before any data access</li>
              <li className="flex gap-2"><MonitorSmartphone className="text-teal-brand shrink-0" aria-hidden /> Works in your current EHR/PM. No forced software migration</li>
              <li className="flex gap-2"><UserCheck className="text-teal-brand shrink-0" aria-hidden /> Named account manager for your practice</li>
            </ul>
          </div>
          <div className="space-y-6">
            <Photo src={PHOTOS.hero.src} alt={PHOTOS.hero.alt} className="h-64 lg:h-72" />
            <SampleReport />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-bold text-deep">Where practice revenue quietly leaks</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {leaks.map(l => <div key={l} className="rounded-2xl border p-5 font-medium text-navy bg-white shadow-sm">{l}</div>)}
        </div>
      </section>

      <section className="bg-mist"><div className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-bold text-deep">Services for US doctors and clinics</h2>
        <p className="mt-3 text-slate-600 max-w-3xl">Hand us the full revenue cycle, or just the part that is causing pain. Either way, one team owns the work and one report shows the result.</p>
        <div className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {services.map(s => (
            <Link key={s.slug} href={`/services/${s.slug}`} className="rounded-3xl bg-white p-6 shadow-sm hover:shadow-md transition group">
              <h3 className="font-bold text-navy group-hover:text-teal-brand">{s.name}</h3>
              <p className="mt-2 text-sm text-slate-600 leading-6">{s.tagline}</p>
              <span className="mt-4 inline-flex items-center gap-1 text-sm font-semibold text-teal-brand">Learn more <ArrowRight size={15} aria-hidden /></span>
            </Link>
          ))}
        </div>
      </div></section>

      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-bold text-deep">How working with OptiRev works</h2>
        <ol className="mt-10 grid md:grid-cols-4 gap-5">
          {[["1. Free AR & Aging Review","BAA first, read-only access. We look at your aging, denials, and payer mix and tell you plainly what we find."],
            ["2. Findings & written plan","You see where money is leaking, plus a clear scope, pricing model, and transition plan in writing."],
            ["3. Onboarding in your EHR","Access, enrollments, and work queues set up while claims keep going out."],
            ["4. Monthly KPI reporting","Your account manager reviews the report with you and flags what needs attention."]].map(([t,d]) => (
            <li key={t} className="rounded-3xl border p-6"><h3 className="font-bold text-navy">{t}</h3><p className="mt-2 text-sm text-slate-600 leading-6">{d}</p></li>
          ))}
        </ol>
      </section>

      <TypicalMonth />
      <section className="bg-mist"><div className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-bold text-deep">Specialties we support</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {specialties.map(s => <Link key={s.slug} href={`/specialties/${s.slug}`} className="rounded-full bg-white border px-5 py-2.5 font-medium text-navy hover:border-teal-brand hover:text-teal-brand transition">{s.name}</Link>)}
        </div>
        <p className="mt-4 text-slate-600">Don&apos;t see your specialty? <Link href="/contact" className="text-teal-brand font-semibold">Ask us</Link>. Billing workflows differ by specialty, and we will tell you honestly if yours is a fit.</p>
      </div></section>

      <section className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="text-3xl font-bold text-deep mb-8">Frequently asked questions</h2>
        <Faq items={generalFaqs.slice(0, 6)} />
      </section>
      <CtaBand />
    </>
  );
}
