import { generalFaqs } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { PageHero, CtaBand } from "@/components/ui";
import Faq from "@/components/Faq";
import Schema from "@/components/Schema";
export const metadata = pageMeta("Frequently Asked Questions", "Answers for US practices about OptiRev services, pricing models, transition, EHR fit, security, and reporting.", "/faq");
export default function FaqPage() {
  const groups = [...new Set(generalFaqs.map(f => f.group))];
  return (<>
    <Schema data={{ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: generalFaqs.map(f => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }} />
    <PageHero eyebrow="FAQ" title="Frequently asked questions" text="Straight answers about services, pricing, switching, security, and reporting. Anything we missed, email contact@optirevhealthcare.com and we will reply within one business day." />
    <section className="mx-auto max-w-4xl px-4 py-16 space-y-12">
      {groups.map(g => (
        <div key={g}><h2 className="text-2xl font-bold text-deep mb-5">{g}</h2>
          <Faq items={generalFaqs.filter(f => f.group === g)} /></div>
      ))}
    </section>
    <CtaBand />
  </>);
}
