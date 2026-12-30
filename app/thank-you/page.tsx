import Link from "next/link";
import { CheckCircle2 } from "lucide-react";
import { pageMeta } from "@/lib/seo";
export const metadata = { ...pageMeta("Thank You", "Thank you for contacting OptiRev Healthcare.", "/thank-you"), robots: { index: false, follow: false } };
export default function ThankYou() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center">
      <CheckCircle2 className="mx-auto text-teal-brand" size={56} aria-hidden />
      <h1 className="mt-6 text-4xl font-bold text-deep">Thank you. We have your request.</h1>
      <p className="mt-4 text-slate-600 leading-8">We reply within one business day to arrange your free AR &amp; Aging Review. A BAA will be signed before any data access, and please do not send patient information by email.</p>
      <Link href="/resources" className="mt-8 inline-block rounded-full bg-navy px-7 py-3.5 font-semibold text-white hover:bg-teal-brand transition">Read Practice Resources</Link>
    </section>
  );
}
