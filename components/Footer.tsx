import Link from "next/link";
import Image from "next/image";
import { services, specialties, CONTACT_EMAIL, BUSINESS_HOURS } from "@/lib/content";
export default function Footer() {
  return (
    <footer className="bg-deep text-slate-200 mt-0">
      <div className="mx-auto max-w-7xl px-4 py-14 grid gap-10 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <span className="inline-block bg-white rounded-xl px-3 py-2">
            <Image src="/images/optirev-logo.svg" alt="OptiRev Healthcare logo" width={214} height={103} className="h-14 w-auto" />
          </span>
          <p className="mt-4 text-sm leading-6">Billing, coding, credentialing, and AR follow-up for US doctors and clinics. We work in your existing EHR and review the numbers with you every month.</p>
          <p className="mt-3 text-sm"><a className="hover:text-teal-brand" href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></p>
          <p className="mt-2 text-sm">{BUSINESS_HOURS}. We reply within one business day.</p>
        </div>
        <nav aria-label="Services"><h3 className="font-semibold text-white mb-3">Services</h3><ul className="space-y-2 text-sm">
          {services.map(s => <li key={s.slug}><Link className="hover:text-teal-brand" href={`/services/${s.slug}`}>{s.name}</Link></li>)}
        </ul></nav>
        <nav aria-label="Specialties"><h3 className="font-semibold text-white mb-3">Specialties</h3><ul className="space-y-2 text-sm">
          {specialties.map(s => <li key={s.slug}><Link className="hover:text-teal-brand" href={`/specialties/${s.slug}`}>{s.name}</Link></li>)}
        </ul></nav>
        <nav aria-label="Company"><h3 className="font-semibold text-white mb-3">Company</h3><ul className="space-y-2 text-sm">
          <li><Link className="hover:text-teal-brand" href="/why-optirev">Why OptiRev</Link></li>
          <li><Link className="hover:text-teal-brand" href="/pricing">Pricing</Link></li>
          <li><Link className="hover:text-teal-brand" href="/free-ar-review">Free AR &amp; Aging Review</Link></li>
          <li><Link className="hover:text-teal-brand" href="/resources">Resources</Link></li>
          <li><Link className="hover:text-teal-brand" href="/faq">FAQ</Link></li>
          <li><Link className="hover:text-teal-brand" href="/about">About</Link></li>
          <li><Link className="hover:text-teal-brand" href="/contact">Contact</Link></li>
          <li><Link className="hover:text-teal-brand" href="/privacy-policy">Privacy Policy</Link></li>
          <li><Link className="hover:text-teal-brand" href="/terms">Terms of Service</Link></li>
          <li><Link className="hover:text-teal-brand" href="/hipaa-security">HIPAA &amp; Security</Link></li>
        </ul></nav>
      </div>
      <div className="border-t border-white/10"><div className="mx-auto max-w-7xl px-4 py-5 text-xs flex flex-wrap gap-2 justify-between">
        <span>© {new Date().getFullYear()} OptiRev Healthcare. All rights reserved.</span>
        <span>Please do not submit patient information through this website.</span>
      </div></div>
    </footer>
  );
}
