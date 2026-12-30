import { pageMeta } from "@/lib/seo";
import { PageHero, CheckList } from "@/components/ui";
import LeadForm from "@/components/LeadForm";
export const metadata = pageMeta("Free AR & Aging Review", "Complimentary AR & Aging Review for US practices: BAA first, read-only access, aging and denial findings yours to keep. No obligation.", "/free-ar-review");
export default function FreeReview() {
  return (<>
    <PageHero eyebrow="Free AR & Aging Review" title="See exactly where your revenue is stuck" text="A complimentary review of your accounts receivable aging and denial patterns — BAA signed first, read-only access, findings yours to keep whether or not you engage us." />
    <section className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-2 gap-12 items-start">
      <div className="space-y-10">
        <div><h2 className="text-2xl font-bold text-deep mb-5">What you receive</h2>
          <CheckList items={["AR aging breakdown by payer and bucket", "Denial pattern summary by reason code", "Payer-mix and timely-filing risk notes", "Recovery opportunity list, prioritized by value", "Clear next-step plan with pricing model options"]} /></div>
        <div><h2 className="text-2xl font-bold text-deep mb-5">How it works</h2>
          <CheckList items={["You submit the form (no patient information, please)", "We sign a BAA before any data access", "Read-only access to aging/denial reports", "Findings reviewed with you on a call", "Written proposal only if you want one"]} /></div>
      </div>
      <LeadForm source="free-ar-review" />
    </section>
  </>);
}
