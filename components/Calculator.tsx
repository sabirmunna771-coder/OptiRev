"use client";
import { useMemo, useState } from "react";
export default function Calculator() {
  const [collections, setCollections] = useState(100000);
  const [rate, setRate] = useState(5);
  const fee = useMemo(() => collections * (rate / 100), [collections, rate]);
  const fmt = (n: number) => n.toLocaleString("en-US", { style: "currency", currency: "USD", maximumFractionDigits: 0 });
  return (
    <div className="rounded-3xl border bg-white p-6 shadow-sm">
      <h3 className="text-xl font-bold text-deep">Model your billing fee</h3>
      <p className="text-sm text-slate-500 mt-1">Illustrative calculator — enter a rate to model your fee. Your OptiRev rate is confirmed in writing after your free review.</p>
      <label className="block mt-6 font-medium" htmlFor="collections">Monthly collections: {fmt(collections)}</label>
      <input id="collections" type="range" min={10000} max={500000} step={5000} value={collections}
        onChange={e => setCollections(Number(e.target.value))} className="w-full accent-teal-500" />
      <label className="block mt-4 font-medium" htmlFor="rate">Rate you want to model (% of collections)</label>
      <input id="rate" type="number" min={0} max={20} step={0.25} value={rate}
        onChange={e => setRate(Number(e.target.value))} className="mt-1 w-full rounded-lg border px-3 py-2" />
      <div className="mt-6 rounded-2xl bg-mist p-5">
        <p className="text-sm text-slate-500">Estimated monthly fee at {rate}%</p>
        <p className="text-3xl font-bold text-navy">{fmt(fee)}<span className="text-base font-medium text-slate-500"> / month</span></p>
        <p className="text-sm text-slate-500 mt-1">Annual: {fmt(fee * 12)} · Fee = collections × agreed rate</p>
      </div>
    </div>
  );
}
