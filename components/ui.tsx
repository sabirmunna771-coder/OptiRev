import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
export function CtaBand({ title = "See where your revenue is stuck", text = "Start with the free AR & Aging Review. BAA signed first, read-only access, and the findings are yours to keep either way." }) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div><h2 className="text-3xl font-bold">{title}</h2><p className="mt-2 text-slate-200 max-w-2xl">{text}</p></div>
        <Link href="/free-ar-review" className="shrink-0 inline-flex items-center gap-2 rounded-full bg-teal-brand px-6 py-3 font-semibold hover:bg-white hover:text-navy transition">Get My Free AR Review <ArrowRight size={18} aria-hidden /></Link>
      </div>
    </section>
  );
}
export function CheckList({ items }: { items: string[] }) {
  return <ul className="space-y-3">{items.map(i => (
    <li key={i} className="flex gap-3"><CheckCircle2 className="text-teal-brand shrink-0 mt-0.5" size={20} aria-hidden /><span>{i}</span></li>
  ))}</ul>;
}
export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-6">
      <ol className="flex flex-wrap gap-1">
        {items.map((it, i) => (
          <li key={it.path} className="flex gap-1">
            {i > 0 && <span aria-hidden>/</span>}
            {i === items.length - 1 ? <span aria-current="page" className="text-navy font-medium">{it.name}</span>
              : <Link href={it.path} className="hover:text-teal-brand">{it.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-teal-brand font-semibold uppercase tracking-wide text-sm">{eyebrow}</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-deep max-w-3xl">{title}</h1>
        <p className="mt-4 text-lg text-slate-600 max-w-3xl">{text}</p>
      </div>
    </section>
  );
}

import Image from "next/image";
import { BarChart3 } from "lucide-react";

export function Photo({ src, alt, className = "h-72" }: { src: string; alt: string; className?: string }) {
  return (
    <div className={`relative overflow-hidden rounded-3xl shadow-lg ${className}`}>
      <Image src={src} alt={alt} fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" />
    </div>
  );
}

const payerMix: [string, number][] = [["Medicare", 34], ["Blue Cross Blue Shield", 26], ["UnitedHealthcare", 16], ["Aetna", 12], ["Cigna", 12]];
const denialReasons: [string, string][] = [
  ["CO-97", "Bundled into another service"],
  ["CO-16", "Missing information on claim"],
  ["CO-50", "Non-covered service"],
  ["CO-197", "No prior authorization"],
];
export function SampleReport() {
  return (
    <div className="rounded-3xl bg-white shadow-xl border p-6" aria-label="Sample monthly KPI report">
      <div className="flex items-center justify-between gap-3">
        <h2 className="font-bold text-deep flex items-center gap-2"><BarChart3 className="text-teal-brand" aria-hidden /> Monthly KPI report</h2>
        <span className="text-xs bg-amber-100 text-amber-800 rounded-full px-2 py-1 font-medium shrink-0">Sample report: illustrative data</span>
      </div>
      <div className="grid grid-cols-2 gap-4 mt-6">
        {[["First-pass acceptance", "Tracked monthly"], ["Denial rate", "By reason code"], ["Days in AR", "Trend vs last month"], ["Net collection rate", "By payer"]].map(([k, v]) => (
          <div key={k} className="rounded-2xl bg-mist p-4"><p className="font-semibold text-navy">{k}</p><p className="text-sm text-slate-500 mt-1">{v}</p></div>
        ))}
      </div>
      <div className="mt-6">
        <p className="text-sm font-medium text-slate-600 mb-2">AR aging buckets (sample)</p>
        {[["0 to 30 days", 82], ["31 to 60 days", 54], ["61 to 90 days", 31], ["90+ days", 16]].map(([label, pct]) => (
          <div key={label as string} className="flex items-center gap-3 mb-2 text-sm">
            <span className="w-28 shrink-0">{label}</span>
            <span className="h-3 rounded-full bg-teal-brand/80" style={{ width: `${pct}%` }} />
          </div>
        ))}
      </div>
      <div className="mt-6 grid sm:grid-cols-2 gap-6">
        <div>
          <p className="text-sm font-medium text-slate-600 mb-2">Payer mix (sample)</p>
          <ul className="space-y-1.5 text-sm">
            {payerMix.map(([p, pct]) => (
              <li key={p} className="flex justify-between gap-3"><span>{p}</span><span className="font-medium text-navy">{pct}%</span></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-slate-600 mb-2">Top denial reasons (sample)</p>
          <ul className="space-y-1.5 text-sm">
            {denialReasons.map(([code, desc]) => (
              <li key={code}><span className="font-medium text-navy">{code}</span> <span className="text-slate-600">{desc}</span></li>
            ))}
          </ul>
        </div>
      </div>
      <p className="text-xs text-slate-400 mt-4">Illustrative layout only. Your report is built from your practice data and reviewed with you each month.</p>
    </div>
  );
}

const monthSteps: [string, string][] = [
  ["Week 1", "Eligibility checks run ahead of the schedule. Authorizations submitted and tracked. Charges reviewed and claims scrubbed before they go out."],
  ["Week 2", "Clearinghouse rejections worked. ERAs posted and reconciled to bank deposits. Denials sorted by value and deadline, appeals filed with records attached."],
  ["Week 3", "AR follow-up calls with payer reference numbers logged. Credentialing applications chased, CAQH attestations kept current. Patient statements sent with balances explained."],
  ["Week 4", "Month-end close. Your KPI report is prepared and your account manager reviews it with you: what collected, what denied, what is aging, and what we are doing about it."],
];
export function TypicalMonth() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-16">
      <h2 className="text-3xl font-bold text-deep">How a typical month looks</h2>
      <p className="mt-3 text-slate-600 max-w-3xl">No black box. This is the rhythm your practice can expect once billing is running with us.</p>
      <ol className="mt-10 grid md:grid-cols-2 lg:grid-cols-4 gap-5">
        {monthSteps.map(([t, d]) => (
          <li key={t} className="rounded-3xl border p-6 bg-white shadow-sm">
            <p className="text-teal-brand font-semibold uppercase tracking-wide text-sm">{t}</p>
            <p className="mt-2 text-sm text-slate-600 leading-6">{d}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
