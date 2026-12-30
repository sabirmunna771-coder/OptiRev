import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { articles } from "@/lib/content";
import { pageMeta } from "@/lib/seo";
import { PageHero, CtaBand } from "@/components/ui";
export const metadata = pageMeta("Medical Billing Resources for Practice Owners", "Practical guides for US practice owners and managers: denials, AR aging, credentialing, and switching billing companies.", "/resources");
export default function Resources() {
  return (<>
    <PageHero eyebrow="Resources" title="Guides for practice owners & managers" text="Practical guides on denials, AR aging, credentialing, and switching billing companies. Written in plain language for US doctors, clinic owners, and practice managers." />
    <section className="mx-auto max-w-7xl px-4 py-16 grid sm:grid-cols-2 gap-6">
      {articles.map(a => (
        <Link key={a.slug} href={`/resources/${a.slug}`} className="rounded-3xl border p-7 bg-white hover:shadow-lg transition group">
          <p className="text-sm text-slate-500">{a.readMins} min read</p>
          <h2 className="mt-2 text-xl font-bold text-navy group-hover:text-teal-brand">{a.title}</h2>
          <p className="mt-2 text-slate-600 leading-6">{a.description}</p>
          <span className="mt-4 inline-flex items-center gap-1 font-semibold text-teal-brand">Read guide <ArrowRight size={16} aria-hidden /></span>
        </Link>
      ))}
    </section>
    <CtaBand />
  </>);
}
