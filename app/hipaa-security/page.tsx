import { pageMeta } from "@/lib/seo";
export const metadata = pageMeta("HIPAA & Security", "How OptiRev Healthcare approaches HIPAA-aligned processes and data security.", "/hipaa-security");
export default function Page() {
  return (
    <article className="mx-auto max-w-3xl px-4 py-14">
      <h1 className="text-4xl font-bold text-deep">HIPAA & Security</h1>
      <p className="mt-3 text-slate-500">OptiRev Healthcare · Draft pending legal review</p>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">BAA before access</h2><p className="mt-3 text-slate-700 leading-8">A Business Associate Agreement is signed before we access any client system or data. The free AR & Aging Review uses read-only access under that BAA.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Access controls</h2><p className="mt-3 text-slate-700 leading-8">Team access uses named logins with role-based permissions limited to the systems and functions each person needs. Shared accounts are not used for client systems.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Safeguards</h2><p className="mt-3 text-slate-700 leading-8">We follow HIPAA-aligned administrative, technical, and physical safeguards, including staff confidentiality obligations, secure connections, and access logging where systems support it.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Website forms</h2><p className="mt-3 text-slate-700 leading-8">Website forms are for business inquiries only. Please never submit patient information (PHI) through this website or by email.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Incident process</h2><p className="mt-3 text-slate-700 leading-8">Suspected security incidents are escalated immediately under our incident response process and handled in line with BAA obligations.</p></section>
        <section className="mt-10"><h2 className="text-2xl font-bold text-navy">Questions</h2><p className="mt-3 text-slate-700 leading-8">Security questions: contact@optirevhealthcare.com.</p></section>
    </article>
  );
}
