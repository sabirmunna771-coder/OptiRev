import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, SITE_URL } from "@/lib/content";
import { pageMeta, breadcrumbSchema } from "@/lib/seo";
import { Breadcrumbs, CtaBand } from "@/components/ui";
import Schema from "@/components/Schema";
export function generateStaticParams() { return articles.map(a => ({ slug: a.slug })); }
export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find(x => x.slug === slug);
  if (!a) return {};
  return pageMeta(a.title, a.description, `/resources/${a.slug}`);
}
export default async function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const a = articles.find(x => x.slug === slug);
  if (!a) notFound();
  const more = articles.filter(x => x.slug !== slug);
  return (<>
    <Schema data={{ "@context": "https://schema.org", "@type": "Article", headline: a.title, description: a.description, datePublished: a.date, author: { "@type": "Organization", name: "OptiRev Healthcare" }, publisher: { "@type": "Organization", name: "OptiRev Healthcare", logo: { "@type": "ImageObject", url: `${SITE_URL}/images/optirev-logo.svg` } } }} />
    <Schema data={breadcrumbSchema([{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }, { name: a.title, path: `/resources/${a.slug}` }])} />
    <article className="mx-auto max-w-3xl px-4 py-14">
      <Breadcrumbs items={[{ name: "Home", path: "/" }, { name: "Resources", path: "/resources" }, { name: a.title, path: `/resources/${a.slug}` }]} />
      <h1 className="text-4xl font-bold text-deep leading-tight">{a.title}</h1>
      <p className="mt-3 text-slate-500">By OptiRev Healthcare · {a.readMins} min read</p>
      {a.sections.map(s => (
        <section key={s.h} className="mt-10">
          <h2 className="text-2xl font-bold text-navy">{s.h}</h2>
          {s.body.map(p => <p key={p.slice(0, 32)} className="mt-3 text-slate-700 leading-8">{p}</p>)}
        </section>
      ))}
      <div className="mt-14 rounded-3xl bg-mist p-7">
        <h2 className="font-bold text-deep">Want this looked at for your practice?</h2>
        <p className="mt-2 text-slate-600">Start with a complimentary AR &amp; Aging Review — BAA first, read-only, no obligation.</p>
        <Link href="/free-ar-review" className="mt-4 inline-block rounded-full bg-teal-brand px-6 py-3 font-semibold text-white hover:bg-navy transition">Get My Free Review</Link>
      </div>
      <h2 className="mt-14 text-2xl font-bold text-deep">More resources</h2>
      <ul className="mt-4 space-y-2">{more.map(m => <li key={m.slug}><Link href={`/resources/${m.slug}`} className="text-navy font-medium hover:text-teal-brand">{m.title}</Link></li>)}</ul>
    </article>
    <CtaBand />
  </>);
}
