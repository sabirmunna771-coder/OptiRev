import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { PageHero, CheckList, CtaBand } from "@/components/ui";
import Calculator from "@/components/Calculator";
import Faq from "@/components/Faq";
export const metadata = pageMeta("Medical Billing Pricing Models", "Compare OptiRev pricing models for US practices: percentage of collections, dedicated resource, or fixed monthly. Rate confirmed in writing after your free AR review.", "/pricing");
const models = [
  { name: "Percentage of Collections", desc: "Aligned with your results — you pay a percentage of what is actually collected.", points: ["Full billing and AR follow-up included", "Monthly KPI reporting", "Named account manager", "Rate confirmed after free review"] },
  { name: "Dedicated Resource", desc: "A dedicated billing specialist working your queues on an agreed schedule.", points: ["Defined hours and task scope", "Works inside your EHR/PM", "Supervision and quality checks", "Rate confirmed after free review"] },
  { name: "Fixed Monthly", desc: "Predictable monthly fee for a defined scope of services.", points: ["Agreed service scope in writing", "Monthly KPI reporting", "Quarterly scope review", "Fee confirmed after free review"] },
];
export default function Pricing() {
  return (<>
    <PageHero eyebrow="Pricing" title="Clear pricing models, confirmed in writing" text="We do not publish a headline rate that may not fit your practice. Choose a model, start with a free AR & Aging Review, and receive your exact rate in writing before you commit." />
    <section className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-3 gap-6">
      {models.map(m => (
        <article key={m.name} className="rounded-3xl border p-7 bg-white shadow-sm flex flex-col">
          <h2 className="text-xl font-bold text-deep">{m.name}</h2>
          <p className="mt-2 text-slate-600 leading-6">{m.desc}</p>
          <div className="mt-5 flex-1"><CheckList items={m.points} /></div>
          <Link href="/free-ar-review" className="mt-7 text-center rounded-full bg-navy text-white font-semibold py-3 hover:bg-teal-brand transition">Get My Rate</Link>
        </article>
      ))}
    </section>
    <section className="mx-auto max-w-7xl px-4 pb-16 grid lg:grid-cols-2 gap-10 items-start">
      <Calculator />
      <div>
        <h2 className="text-2xl font-bold text-deep mb-5">Pricing questions</h2>
        <Faq items={[
          { q: "Why is no rate published?", a: "A fair rate depends on specialty, claim volume, payer mix, and scope. Publishing one number for every practice would mislead most of them. Your exact model and rate are confirmed in writing after the free review." },
          { q: "What does credentialing cost?", a: "Credentialing can be added per provider/payer or bundled into a full RCM scope. The fee is confirmed in writing with your proposal." },
          { q: "Are there setup fees or long-term lock-ins?", a: "Terms — including any setup, contract length, and notice period — are stated clearly in your written proposal before you sign anything." },
        ]} />
      </div>
    </section>
    <CtaBand />
  </>);
}
