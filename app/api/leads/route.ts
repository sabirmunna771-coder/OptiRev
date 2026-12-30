import { NextRequest, NextResponse } from "next/server";

// Simple in-memory rate limit stub (per instance). For production scale,
// replace with a durable store (e.g. Upstash) if lead volume grows.
const hits = new Map<string, { count: number; reset: number }>();
function rateLimited(ip: string) {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || now > entry.reset) { hits.set(ip, { count: 1, reset: now + 60_000 }); return false; }
  entry.count += 1;
  return entry.count > 5;
}
const clean = (v: unknown, max = 500) => String(v ?? "").trim().slice(0, max);
export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  if (rateLimited(ip)) return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  let body: Record<string, unknown>;
  try { body = await req.json(); } catch { return NextResponse.json({ error: "Invalid request" }, { status: 400 }); }
  if (clean(body.website)) return NextResponse.json({ ok: true }); // honeypot
  const lead = {
    practiceName: clean(body.practiceName, 200), contactName: clean(body.contactName, 200),
    email: clean(body.email, 200), state: clean(body.state, 100), specialty: clean(body.specialty, 100),
    ehr: clean(body.ehr, 200), claimsBand: clean(body.claimsBand, 50), problem: clean(body.problem, 100),
    message: clean(body.message, 2000), source: clean(body.source, 50), consent: clean(body.consent, 10),
  };
  if (!lead.practiceName || !lead.specialty || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(lead.email) || lead.consent !== "yes") {
    return NextResponse.json({ error: "Missing required fields" }, { status: 422 });
  }
  const turnstileSecret = process.env.TURNSTILE_SECRET_KEY;
  if (turnstileSecret) {
    const token = clean(body.turnstileToken, 2000);
    const verify = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
      method: "POST", headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body: new URLSearchParams({ secret: turnstileSecret, response: token, remoteip: ip }),
    }).then(r => r.json()).catch(() => ({ success: false }));
    if (!verify.success) return NextResponse.json({ error: "Spam check failed" }, { status: 422 });
  }
  const resendKey = process.env.RESEND_API_KEY;
  const to = process.env.LEAD_TO_EMAIL;
  const from = process.env.LEAD_FROM_EMAIL || "OptiRev Healthcare <noreply@optirevhealthcare.com>";
  const text = Object.entries(lead).map(([k, v]) => `${k}: ${v}`).join("\n");
  if (resendKey && to) {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${resendKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from, to: [to], reply_to: lead.email, subject: `New lead (${lead.source}): ${lead.practiceName}`, text }),
    });
    if (!res.ok) {
      console.error("Lead email delivery failed", res.status, text);
      return NextResponse.json({ error: "Delivery failed" }, { status: 502 });
    }
  } else {
    // No email provider configured: log server-side so the lead is not lost,
    // and see README — RESEND_API_KEY + LEAD_TO_EMAIL are required in production.
    console.log("LEAD (email not configured):", text);
  }
  return NextResponse.json({ ok: true });
}
