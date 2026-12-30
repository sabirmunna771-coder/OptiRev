import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Terms of Service", "Terms governing use of the OptiRev Healthcare website.", "/terms");
export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-4xl font-bold text-deep">Terms of Service</h1>
      <p className="mt-3 text-slate-500">OptiRev Healthcare · Draft pending legal review</p>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Website use</h2><p className="mt-3 text-slate-700 leading-8">This website provides general information about OptiRev Healthcare services for US healthcare practices. Content is informational and does not constitute legal, tax, or compliance advice for your specific situation.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">No patient information</h2><p className="mt-3 text-slate-700 leading-8">Do not submit protected health information (PHI) through website forms or email. Client data access occurs only under a signed agreement and Business Associate Agreement.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Services and pricing</h2><p className="mt-3 text-slate-700 leading-8">Service scope, pricing model, and terms are confirmed in a written proposal and agreement before work begins. Nothing on this website is a binding price quote.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Intellectual property</h2><p className="mt-3 text-slate-700 leading-8">Website content, branding, and materials belong to OptiRev Healthcare or its licensors and may not be reproduced without permission.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Limitation of liability</h2><p className="mt-3 text-slate-700 leading-8">To the extent permitted by law, OptiRev Healthcare is not liable for indirect or consequential damages arising from use of this website.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Contact</h2><p className="mt-3 text-slate-700 leading-8">Questions about these terms: contact@optirevhealthcare.com.</p></section>
    </article>
  );
}
