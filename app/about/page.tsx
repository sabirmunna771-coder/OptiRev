import { pageMeta } from "@/lib/seo";
import { PageHero, CheckList, CtaBand } from "@/components/ui";
export const metadata = pageMeta("About OptiRev Healthcare", "OptiRev Healthcare helps US doctors and clinics optimize healthcare revenue with billing, coding, credentialing and RCM inside their existing EHR.", "/about");
export default function About() {
  return (<>
    <PageHero eyebrow="About" title="Optimizing healthcare revenue" text="OptiRev Healthcare partners with independent US practices to run a cleaner revenue cycle — so providers can focus on patients while we handle billing, coding, credentialing, denials, and AR." />
    <section className="mx-auto max-w-7xl px-4 py-16 grid lg:grid-cols-2 gap-12">
      <div><h2 className="text-2xl font-bold text-deep mb-5">Who we serve</h2>
        <CheckList items={["Independent physician practices and clinics across the USA", "Practice owners and managers who want KPI visibility", "Groups switching from in-house billing or another vendor", "Specialties from family medicine to orthopedics and behavioral health"]} /></div>
      <div><h2 className="text-2xl font-bold text-deep mb-5">How we work</h2>
        <CheckList items={["Inside your existing EHR/PM — no forced software migration", "Named account manager and defined work queues", "BAA before data access; named logins and role-based permissions", "Monthly KPI reporting reviewed with you, not just sent"]} /></div>
    </section>
    <section className="mx-auto max-w-7xl px-4 pb-16">
      <div className="rounded-3xl border border-dashed p-8 text-center text-slate-500">
        <h2 className="font-bold text-navy">Our team</h2>
        <p className="mt-2">[Team profiles pending — owner to confirm names, roles, and credentials before publishing.]</p>
      </div>
    </section>
    <CtaBand />
  </>);
}
