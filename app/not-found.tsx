import Link from "next/link";
export default function NotFound() {
  return (
    <section className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="text-teal-brand font-bold">404</p>
      <h1 className="mt-2 text-4xl font-bold text-deep">Page not found</h1>
      <p className="mt-4 text-slate-600">The page you are looking for may have moved. Explore our services or start with a free AR review.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <Link href="/services" className="rounded-full bg-navy px-7 py-3.5 font-semibold text-white hover:bg-teal-brand transition">View Services</Link>
        <Link href="/free-ar-review" className="rounded-full bg-teal-brand px-7 py-3.5 font-semibold text-white hover:bg-navy transition">Free AR Review</Link>
      </div>
    </section>
  );
}
