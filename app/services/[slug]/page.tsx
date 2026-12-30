import Link from "next/link";
import { notFound } from "next/navigation";
import { services, SITE_URL } from "@/lib/content";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
import { Breadcrumbs, CheckList, CtaBand } from "@/components/ui";
import Faq from "@/components/Faq";
import Schema from "@/components/Schema";
export function generateStaticParams() { return services.map(s => ({ slug: s.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find(x => x.slug === slug);
  if (!s) return {};
  return pageMeta(`${s.name} in the USA`, s.intro, `/services/${s.slug}`);
}
export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const s = services.find(x => x.slug === slug);
  if (!s) notFound();
  const related = services.filter(x => x.slug !== slug).slice(0, 3);
  return (<>
    <Schema data={{ "@context": "https://schema.org", "@type": "Service", name: s.name, description: s.intro, provider: { "@type": "ProfessionalService", name: "OptiRev Healthcare", url: SITE_URL }, areaServed: "US" }} />
    <Schema data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }])} />
    <Schema data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: s.faqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    <section className="bg-mist"><div className="mx-auto max-w-7xl px-4 py-14">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Services", path: "/services" }, { name: s.name, path: `/services/${s.slug}` }]} />
      <h1 className="text-4xl sm:text-5xl font-bold text-deep">{s.name} for US Practices</h1>
      <p className="mt-3 text-xl font-medium text-navy">{s.tagline}</p>
      <p className="mt-4 text-lg text-slate-600 max-w-3xl leading-8">{s.intro}</p>
      <Link href="/free-ar-review" className="mt-8 inline-block rounded-full bg-teal-brand px-7 py-3.5 font-semibold text-white hover:bg-navy transition">Start With a Free AR Review</Link>
    </div></section>
    <section className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-3 gap-12">
      <div className="lg:col-span-2 space-y-14">
        <div><h2 className="text-2xl font-bold text-deep mb-5">What&apos;s included</h2><CheckList items={s.included} /></div>
        <div><h2 className="text-2xl font-bold text-deep mb-5">How it works</h2>
          <ol className="space-y-4">{s.workflow.map((step, i) => (
            <li key={step} className="flex gap-4"><span className="shrink-0 w-8 h-8 rounded-full bg-navy text-white flex items-center justify-center font-bold">{i + 1}</span><span className="pt-1">{step}</span></li>
          ))}</ol></div>
        <div><h2 className="text-2xl font-bold text-deep mb-5">Problems this solves</h2><CheckList items={s.problems} /></div>
        <div><h2 className="text-2xl font-bold text-deep mb-5">Frequently asked questions</h2><Faq items={s.faqs} /></div>
      </div>
      <aside className="space-y-6">
        <div className="rounded-3xl border p-6"><h2 className="font-bold text-deep mb-4">Who this is for</h2><CheckList items={s.whoFor} /></div>
        <div className="rounded-3xl bg-mist p-6"><h2 className="font-bold text-deep mb-4">KPIs we report</h2><CheckList items={s.kpis} /></div>
        <div className="rounded-3xl border p-6"><h2 className="font-bold text-deep mb-4">Related services</h2>
          <ul className="space-y-2">{related.map(r => <li key={r.slug}><Link href={`/services/${r.slug}`} className="text-navy font-medium hover:text-teal-brand">{r.name}</Link></li>)}</ul></div>
      </aside>
    </section>
    <CtaBand />
  </>);
}
