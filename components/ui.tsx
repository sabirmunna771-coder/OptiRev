import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
export function CtaBand({ title = "See where your revenue is stuck", text = "Start with a complimentary AR & Aging Review. BAA signed first, read-only access, findings yours to keep." }) {
  return (
    <section className="bg-navy text-white">
      <div className="mx-auto max-w-7xl px-4 py-14 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div><h2 className="text-3xl font-bold">{title}</h2><p className="mt-2 text-slate-200 max-w-2xl">{text}</p></div>
        <Link href="/free-ar-review" className="shrink-0 inline-flex items-center gap-2 rounded-full bg-teal-brand px-6 py-3 font-semibold hover:bg-white hover:text-navy transition">Get My Free AR Review <ArrowRight size={18} aria-hidden /></Link>
      </div>
    </section>
  );
}
export function CheckList({ items }: { items: string[] }) {
  return <ul className="space-y-3">{items.map(i => (
    <li key={i} className="flex gap-3"><CheckCircle2 className="text-teal-brand shrink-0 mt-0.5" size={20} aria-hidden /><span>{i}</span></li>
  ))}</ul>;
}
export function Breadcrumbs({ items }: { items: { name: string; path: string }[] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-slate-500 mb-6">
      <ol className="flex flex-wrap gap-1">
        {items.map((it, i) => (
          <li key={it.path} className="flex gap-1">
            {i > 0 && <span aria-hidden>/</span>}
            {i === items.length - 1 ? <span aria-current="page" className="text-navy font-medium">{it.name}</span>
              : <Link href={it.path} className="hover:text-teal-brand">{it.name}</Link>}
          </li>
        ))}
      </ol>
    </nav>
  );
}
export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="bg-mist">
      <div className="mx-auto max-w-7xl px-4 py-14">
        <p className="text-teal-brand font-semibold uppercase tracking-wide text-sm">{eyebrow}</p>
        <h1 className="mt-2 text-4xl sm:text-5xl font-bold text-deep max-w-3xl">{title}</h1>
        <p className="mt-4 text-lg text-slate-600 max-w-3xl">{text}</p>
      </div>
    </section>
  );
}
