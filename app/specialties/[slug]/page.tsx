import Link from "next/link";
import { notFound } from "next/navigation";
import { specialties, services } from "@/lib/content";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
import { Breadcrumbs, CheckList, CtaBand } from "@/components/ui";
import Faq from "@/components/Faq";
import Schema from "@/components/Schema";
export function generateStaticParams() { return specialties.map(s => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = specialties.find(x => x.slug === slug);
  if (!s) return {};
  return pageMeta(`${s.name} Medical Billing Services`, `${s.focus} OptiRev provides ${s.name.toLowerCase()} billing, coding review, denial management and AR follow-up for US practices.`, `/specialties/${s.slug}`);
}
export default async function SpecialtyPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = specialties.find(x => x.slug === slug);
  if (!s) notFound();
  return (<>
    <Schema data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Specialties", path: "/specialties" }, { name: s.name, path: `/specialties/${s.slug}` }])} />
    <Schema data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    <section className="bg-mist"><div className="mx-auto max-w-7xl px-4 py-14">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Specialties", path: "/specialties" }, { name: s.name, path: `/specialties/${s.slug}` }]} />
      <h1 className="text-4xl sm:text-5xl font-bold text-deep">{s.name} Medical Billing</h1>
      <p className="mt-4 text-lg text-slate-600 max-w-3xl leading-8">{s.focus} OptiRev supports {s.name.toLowerCase()} practices across the USA with eligibility verification, coding review, clean claim submission, denial management, and AR follow-up — inside your existing EHR.</p>
      <Link href="/free-ar-review" className="mt-8 inline-block rounded-full bg-teal-brand px-7 py-3.5 font-semibold text-white hover:bg-navy transition">Get a Free AR &amp; Aging Review</Link>
    </div></section>
    <section className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 space-y-14">
        <div><h2 className="text-2xl font-bold text-deep mb-5">Common {s.name.toLowerCase()} billing challenges</h2><CheckList items={s.challenges} /></div>
        <div><h2 className="text-2xl font-bold text-deep mb-5">Coding &amp; documentation focus areas</h2><CheckList items={s.notes} /></div>
        <div><h2 className="text-2xl font-bold text-deep mb-5">Frequently asked questions</h2><Faq items={s.faqs} /></div>
      </div>
      <aside className="space-y-6">
        <div className="rounded-3xl bg-mist p-6"><h2 className="font-bold text-deep mb-4">Services for your practice</h2>
          <ul className="space-y-2">{services.slice(0, 5).map(r => <li key={r.slug}><Link href={`/services/${r.slug}`} className="text-navy font-medium hover:text-teal-brand">{r.name}</Link></li>)}</ul></div>
        <div className="rounded-3xl border p-6"><h2 className="font-bold text-deep mb-3">Monthly KPI reporting</h2>
          <p className="text-sm text-slate-600 leading-6">First-pass acceptance, denial rate by reason, days in AR, and net collection rate — reviewed with your named account manager.</p></div>
      </aside>
    </section>
    <CtaBand />
  </>);
}
