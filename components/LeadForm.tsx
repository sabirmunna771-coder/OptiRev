"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
export default function LeadForm({ source }: { source: string }) {
  const router = useRouter();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [sending, setSending] = useState(false);
  const [failed, setFailed] = useState("");
  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const data = Object.fromEntries(fd.entries()) as Record<string, string>;
    const errs: Record<string, string> = {};
    if (!data.practiceName) errs.practiceName = "Practice name is required.";
    if (!data.specialty) errs.specialty = "Please select your specialty.";
    if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) errs.email = "Enter a valid work email.";
    if (!data.consent) errs.consent = "Please confirm consent so we can contact you.";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setSending(true); setFailed("");
    try {
      const res = await fetch("/api/leads", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...data, source }) });
      if (!res.ok) throw new Error("failed");
      router.push("/thank-you");
    } catch {
      setFailed("Something went wrong on our end. Please email contact@optirevhealthcare.com and we will reply within one business day.");
    } finally { setSending(false); }
  }
  const field = "w-full rounded-lg border px-3 py-2.5 bg-white";
  const err = (k: string) => errors[k] ? <p className="text-sm text-red-600 mt-1" role="alert">{errors[k]}</p> : null;
  return (
    <form onSubmit={onSubmit} noValidate className="rounded-3xl border bg-white p-6 shadow-sm space-y-4">
      <div className="grid sm:grid-cols-2 gap-4">
        <div><label htmlFor="practiceName" className="font-medium">Practice name *</label>
          <input id="practiceName" name="practiceName" className={field} autoComplete="organization" />{err("practiceName")}</div>
        <div><label htmlFor="contactName" className="font-medium">Your name</label>
          <input id="contactName" name="contactName" className={field} autoComplete="name" /></div>
        <div><label htmlFor="email" className="font-medium">Work email *</label>
          <input id="email" name="email" type="email" className={field} autoComplete="email" />{err("email")}</div>
        <div><label htmlFor="state" className="font-medium">State</label>
          <input id="state" name="state" className={field} placeholder="e.g. Texas" /></div>
        <div><label htmlFor="specialty" className="font-medium">Specialty *</label>
          <select id="specialty" name="specialty" className={field} defaultValue="">
            <option value="" disabled>Select specialty</option>
            {["Family Medicine","Internal Medicine","Cardiology","Orthopedics","Mental & Behavioral Health","Pediatrics","General Surgery","Urgent Care","Other"].map(s => <option key={s}>{s}</option>)}
          </select>{err("specialty")}</div>
        <div><label htmlFor="ehr" className="font-medium">Current EHR / PM system</label>
          <input id="ehr" name="ehr" className={field} placeholder="Tell us what you use" /></div>
        <div><label htmlFor="claimsBand" className="font-medium">Monthly claim volume</label>
          <select id="claimsBand" name="claimsBand" className={field} defaultValue="">
            <option value="" disabled>Select range</option>
            {["Under 500","500–1,500","1,500–5,000","5,000+"].map(s => <option key={s}>{s}</option>)}
          </select></div>
        <div><label htmlFor="problem" className="font-medium">Biggest billing problem</label>
          <select id="problem" name="problem" className={field} defaultValue="">
            <option value="" disabled>Select one</option>
            {["Denials","Old AR","Credentialing","Eligibility / authorizations","No reporting visibility","Switching vendors","Other"].map(s => <option key={s}>{s}</option>)}
          </select></div>
      </div>
      <div><label htmlFor="message" className="font-medium">Anything else we should know?</label>
        <textarea id="message" name="message" rows={3} className={field} /></div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <label className="flex gap-3 text-sm text-slate-600">
        <input type="checkbox" name="consent" value="yes" className="mt-1 accent-teal-500" />
        <span>I agree to be contacted by OptiRev Healthcare about this request. *</span>
      </label>{err("consent")}
      <p className="text-sm font-medium text-red-700 bg-red-50 rounded-lg px-3 py-2">Please do not submit patient information (PHI) through this form.</p>
      {failed && <p className="text-sm text-red-600" role="alert">{failed}</p>}
      <p className="text-sm text-slate-600">We reply within one business day, Monday to Friday during US business hours.</p>
      <button disabled={sending} className="w-full rounded-full bg-teal-brand px-6 py-3.5 font-semibold text-white hover:bg-navy transition disabled:opacity-60">
        {sending ? "Sending…" : "Request My Free AR & Aging Review"}
      </button>
    </form>
  );
}
