import { pageMeta } from "@/lib/seo";
import { PageHero, CheckList } from "@/components/ui";
import LeadForm from "@/components/LeadForm";
import { CONTACT_EMAIL } from "@/lib/content";
export const metadata = pageMeta("Contact OptiRev Healthcare", "Contact OptiRev Healthcare about medical billing, coding, credentialing, or a free AR & Aging Review for your US practice.", "/contact");
export default function Contact() {
  return (<>
    <PageHero eyebrow="Contact" title="Talk to OptiRev Healthcare" text="Tell us about your practice and your biggest billing challenge. We reply by email and can schedule a call at a time that suits your practice." />
    <section className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-2 gap-12 items-start">
      <div className="space-y-8">
        <div><h2 className="text-2xl font-bold text-deep mb-3">Email us</h2>
          <a href={`mailto:${CONTACT_EMAIL}`} className="text-lg font-semibold text-teal-brand">{CONTACT_EMAIL}</a>
          <p className="mt-2 text-slate-600">Serving doctors and clinics across the USA.</p></div>
        <div><h2 className="text-2xl font-bold text-deep mb-5">Before you write</h2>
          <CheckList items={["Please do not send patient information (PHI) by email or form", "A BAA is signed before any data access", "The AR & Aging Review is complimentary and without obligation"]} /></div>
      </div>
      <LeadForm source="contact" />
    </section>
  </>);
}
