import { pageMeta } from "@/lib/seo";
import { PageHero, CheckList, CtaBand } from "@/components/ui";
export const metadata = pageMeta("Why OptiRev Healthcare", "Why US practices choose OptiRev: work inside your existing EHR, named account manager, transparent KPI reporting, BAA-first free AR review.", "/why-optirev");
const rows: [string, string, string, string][] = [
  ["Keep your existing EHR", "Yes — no forced migration", "Often requires their software", "Varies"],
  ["Named account manager", "Yes", "Support queue", "Varies"],
  ["Transparent monthly KPI report", "Yes, reviewed with you", "Dashboard access", "Basic reports"],
  ["Credentialing + eligibility + billing", "One team", "Add-on modules", "Often separate"],
  ["Free AR review before commitment", "Yes, BAA-first", "Sales demo", "Rarely"],
  ["Pricing confirmed in writing", "Before you sign", "Bundle pricing", "Headline rate, scope unclear"],
];
export default function Why() {
  return (<>
    <PageHero eyebrow="Why OptiRev" title="Built for independent US practices" text="Software-bundle vendors sell you a new system. Low-cost billing mills sell you a headline rate. OptiRev gives you an accountable team inside the system you already use, with reporting you can actually read." />
    <section className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-2 gap-12">
      <div><h2 className="text-2xl font-bold text-deep mb-5">What you get</h2>
        <CheckList items={["Work inside your existing EHR/PM — no forced migration", "Named account manager who knows your practice", "Monthly KPI report: first-pass acceptance, denials, days in AR, net collections", "Eligibility, coding, billing, denials, AR, and credentialing under one roof", "BAA signed before any data access; named logins, role-based permissions", "Free AR & Aging Review before any commitment"]} /></div>
      <div><h2 className="text-2xl font-bold text-deep mb-5">KPIs we report every month</h2>
        <CheckList items={["First-pass acceptance rate — claims accepted without rejection", "Clean claim rate — claims needing no correction", "Denial rate by reason code, payer, and provider", "Days in accounts receivable — how long revenue stays uncollected", "Net collection rate — collected vs contractually collectible", "AR aging buckets with 90+ day focus list"]} /></div>
    </section>
    <section className="mx-auto max-w-7xl px-4 pb-16 overflow-x-auto">
      <h2 className="text-2xl font-bold text-deep mb-6">How OptiRev compares</h2>
      <table className="w-full min-w-[640px] text-left border rounded-2xl overflow-hidden">
        <thead className="bg-navy text-white"><tr>
          <th className="px-5 py-4">What matters</th><th className="px-5 py-4">OptiRev</th>
          <th className="px-5 py-4">Software-bundle vendors</th><th className="px-5 py-4">Low-cost billing mills</th>
        </tr></thead>
        <tbody>{rows.map(r => (
          <tr key={r[0]} className="border-t odd:bg-mist/60">
            <th className="px-5 py-4 font-semibold text-navy">{r[0]}</th>
            <td className="px-5 py-4 font-medium">{r[1]}</td><td className="px-5 py-4 text-slate-600">{r[2]}</td><td className="px-5 py-4 text-slate-600">{r[3]}</td>
          </tr>))}</tbody>
      </table>
    </section>
    <CtaBand />
  </>);
}
