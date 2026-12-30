"use client";
import { useState } from "react";
import { ChevronDown } from "lucide-react";
export default function Faq({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="divide-y rounded-2xl border bg-white">
      {items.map((f, i) => (
        <div key={f.q}>
          <button className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left font-semibold text-navy"
            aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)}>
            {f.q}<ChevronDown aria-hidden className={open === i ? "rotate-180 transition shrink-0" : "transition shrink-0"} />
          </button>
          {open === i && <p className="px-5 pb-5 text-slate-600 leading-7">{f.a}</p>}
        </div>
      ))}
    </div>
  );
}
