import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("Privacy Policy", "How OptiRev Healthcare handles information submitted through this website.", "/privacy-policy");
export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-4xl font-bold text-deep">Privacy Policy</h1>
      <p className="mt-3 text-slate-500">OptiRev Healthcare · Draft pending legal review</p>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Information we collect</h2><p className="mt-3 text-slate-700 leading-8">When you submit a form or email us, we collect the business contact details you provide — such as practice name, your name, work email, specialty, state, EHR system, and your message. Please do not submit patient information (PHI) through this website.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">How we use it</h2><p className="mt-3 text-slate-700 leading-8">We use your details only to respond to your inquiry, provide the requested review or proposal, and communicate about our services. We do not sell your information.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Cookies and analytics</h2><p className="mt-3 text-slate-700 leading-8">We may use privacy-respecting analytics to understand website usage in aggregate. You can control cookies through your browser settings.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Data security</h2><p className="mt-3 text-slate-700 leading-8">Access to inquiry data is limited to authorized team members. Client engagements involving protected health information are governed by a signed Business Associate Agreement.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Your choices</h2><p className="mt-3 text-slate-700 leading-8">You may ask us to update or delete your contact information at any time by emailing contact@optirevhealthcare.com.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Changes</h2><p className="mt-3 text-slate-700 leading-8">We may update this policy and will post the revised version on this page with a new effective date.</p></section>
    </article>
  );
}
