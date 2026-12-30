import { pageMeta } from "@/lib/seo";
import { PageHero, CheckList, Photo } from "@/components/ui";
import { PHOTOS } from "@/lib/content";
import LeadForm from "@/components/LeadForm";
export const metadata = pageMeta("Free AR & Aging Review", "Complimentary AR & Aging Review for US practices: BAA first, read-only access, aging and denial findings yours to keep. No obligation.", "/free-ar-review");
export default function FreeReview() {
  return (<>
    <PageHero eyebrow="Free AR & Aging Review" title="See exactly where your revenue is stuck" text="We review your AR aging and denial patterns and show you where revenue is stuck. BAA signed first, read-only access, and the findings are yours to keep whether you hire us or not." />
    <section className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-2 gap-12 items-start">
      <div className="space-y-10">
        <Photo src={PHOTOS.doctor.src} alt={PHOTOS.doctor.alt} className="h-60" />
        <div><h2 className="text-2xl font-bold text-deep mb-5">What you receive</h2>
          <CheckList items={["AR aging breakdown by payer and bucket", "Denial pattern summary by reason code", "Payer-mix and timely-filing risk notes", "Recovery opportunity list, prioritized by value", "Clear next-step plan with pricing model options"]} /></div>
        <div><h2 className="text-2xl font-bold text-deep mb-5">How it works</h2>
          <CheckList items={["You send the form. No patient information, please", "We reply within one business day and sign a BAA before any data access", "Read-only access to aging/denial reports", "We walk through the findings with you on a call", "A written proposal only if you ask for one"]} /></div>
      </div>
      <LeadForm source="free-ar-review" />
    </section>
  </>);
}
