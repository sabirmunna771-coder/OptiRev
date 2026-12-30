import Link from "next/link";
import { ArrowRight, ShieldCheck, MonitorSmartphone, UserCheck, BarChart3 } from "lucide-react";
import { services, specialties } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { CtaBand } from "@/components/ui";
import Faq from "@/components/Faq";
import { generalFaqs } from "@/lib/content";
export const metadata = pageMeta("Medical Billing Services for US Practices", "Medical billing, coding, credentialing and AR recovery for independent US practices — inside your existing EHR, named account manager, transparent KPI reporting, free AR & Aging Review.", "/");
const leaks = ["Eligibility denials discovered after the visit", "Coding rework and modifier errors", "Claims submitted late or never followed up", "90+ day AR aging past appeal deadlines", "No visibility into where revenue is stuck"];
export default function Home() {
  return (
    <>
      <section className="bg-gradient-to-br from-mist via-white to-teal-50">
        <div className="mx-auto max-w-7xl px-4 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <p className="text-teal-brand font-semibold uppercase tracking-wide text-sm">Medical Billing • Coding • Credentialing • RCM</p>
            <h1 className="mt-3 text-4xl sm:text-5xl xl:text-6xl font-bold text-deep leading-tight">Get paid fully, faster — without changing your EHR.</h1>
            <p className="mt-5 text-lg text-slate-600 leading-8">OptiRev Healthcare is the billing, coding, credentialing, and AR team for independent US practices. We work inside your existing system, with a named account manager and transparent monthly KPI reporting.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/free-ar-review" className="inline-flex items-center gap-2 rounded-full bg-teal-brand px-7 py-3.5 font-semibold text-white hover:bg-navy transition">Get My Free AR &amp; Aging Review <ArrowRight size={18} aria-hidden /></Link>
              <Link href="/pricing" className="rounded-full border border-navy px-7 py-3.5 font-semibold text-navy hover:bg-navy hover:text-white transition">See Pricing Models</Link>
            </div>
            <ul className="mt-8 space-y-2 text-slate-700">
              <li className="flex gap-2"><ShieldCheck className="text-teal-brand shrink-0" aria-hidden /> BAA signed before any data access</li>
              <li className="flex gap-2"><MonitorSmartphone className="text-teal-brand shrink-0" aria-hidden /> Works in your current EHR/PM — no forced migration</li>
              <li className="flex gap-2"><UserCheck className="text-teal-brand shrink-0" aria-hidden /> Named account manager for your practice</li>
            </ul>
          </div>
          <div className="rounded-3xl bg-white shadow-xl border p-6" aria-label="Sample KPI dashboard">
            <div className="flex items-center justify-between">
              <h2 className="font-bold text-deep flex items-center gap-2"><BarChart3 className="text-teal-brand" aria-hidden /> Monthly KPI Report</h2>
              <span className="text-xs bg-amber-100 text-amber-800 rounded-full px-2 py-1 font-medium">Sample — illustrative data</span>
            </div>
            <div className="grid grid-cols-2 gap-4 mt-6">
              {[["First-pass acceptance","Tracked monthly"],["Denial rate","By reason code"],["Days in AR","Trend vs last month"],["Net collection rate","By payer"]].map(([k,v]) => (
                <div key={k} className="rounded-2xl bg-mist p-4"><p className="font-semibold text-navy">{k}</p><p className="text-sm text-slate-500 mt-1">{v}</p></div>
              ))}
            </div>
            <div className="mt-6">
              <p className="text-sm font-medium text-slate-600 mb-2">AR aging buckets</p>
              {[["0–30 days",82],["31–60 days",54],["61–90 days",31],["90+ days",16]].map(([label,pct]) => (
                <div key={label as string} className="flex items-center gap-3 mb-2 text-sm">
                  <span className="w-24 shrink-0">{label}</span>
                  <span className="h-3 rounded-full bg-teal-brand/80" style={{ width: `${pct}%` }} />
                </div>
              ))}
              <p className="text-xs text-slate-400 mt-3">Illustrative layout only. Your report uses your practice data.</p>
            </div>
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
        <p className="mt-3 text-slate-600 max-w-3xl">One accountable team across the full revenue cycle — or the specific service your practice needs most.</p>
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
          {[["1. Free AR & Aging Review","BAA first, read-only access. We analyze aging, denials, and payer mix."],
            ["2. Findings & written plan","You see the revenue leaks and a clear scope, model, and transition plan."],
            ["3. Onboarding in your EHR","Access, enrollments, and queues set up without disrupting submissions."],
            ["4. Monthly KPI reporting","Transparent metrics reviewed with your named account manager."]].map(([t,d]) => (
            <li key={t} className="rounded-3xl border p-6"><h3 className="font-bold text-navy">{t}</h3><p className="mt-2 text-sm text-slate-600 leading-6">{d}</p></li>
          ))}
        </ol>
      </section>

      <section className="bg-mist"><div className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-3xl font-bold text-deep">Specialties we support</h2>
        <div className="mt-8 flex flex-wrap gap-3">
          {specialties.map(s => <Link key={s.slug} href={`/specialties/${s.slug}`} className="rounded-full bg-white border px-5 py-2.5 font-medium text-navy hover:border-teal-brand hover:text-teal-brand transition">{s.name}</Link>)}
        </div>
        <p className="mt-4 text-slate-600">Don&apos;t see your specialty? <Link href="/contact" className="text-teal-brand font-semibold">Ask us</Link> — billing workflows are adapted to your specialty mix.</p>
      </div></section>

      <section className="mx-auto max-w-4xl px-4 py-16">
        <h2 className="text-3xl font-bold text-deep mb-8">Frequently asked questions</h2>
        <Faq items={generalFaqs.slice(0, 6)} />
      </section>
      <CtaBand />
    </>
  );
}
