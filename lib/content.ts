export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://optirevhealthcare.com";
export const CONTACT_EMAIL = "contact@optirevhealthcare.com";
// [CONFIRM] Owner to confirm before launch: pricing rates, US phone number,
// publishable proof/testimonials, team certifications, contract terms.

export type Service = {
  slug: string; name: string; icon: string; tagline: string; intro: string;
  whoFor: string[]; included: string[]; workflow: string[]; kpis: string[];
  problems: string[]; faqs: { q: string; a: string }[];
};
const stdFaq = (name: string) => [
  { q: `Can OptiRev provide ${name} inside our existing EHR?`, a: "Yes. We work inside your current EHR/PM system wherever access allows, so your team does not face a forced software migration. Tell us your system during the free review and we will confirm the workflow fit in writing." },
  { q: "How does onboarding start?", a: "It starts with a free AR & Aging Review under a signed BAA with read-only access. We share findings first, agree scope and reporting, then onboard with a named account manager and a written transition plan." },
  { q: "What reporting will we receive?", a: "A monthly KPI report covering the metrics listed on this page, plus open-item and denial summaries, reviewed with your named account manager." },
  { q: "How is pricing set?", a: "Pricing depends on scope, claim volume, and specialty mix. We confirm the model and rate in writing after your free review — no invented headline rate, no surprise scope." },
];
export const services: Service[] = [
  { slug: "medical-billing", name: "Medical Billing Services", icon: "ReceiptText",
    tagline: "Clean claims, submitted on time, followed up until paid.",
    intro: "End-to-end medical billing for independent US practices: charge review, claim scrubbing, electronic submission, payment posting, denial work, and patient statements — inside your existing EHR, with a named account manager and transparent monthly KPI reporting.",
    whoFor: ["Independent physician practices and clinics", "Practice managers tired of claim backlogs", "Groups switching from in-house billing or another vendor"],
    included: ["Charge entry review and claim scrubbing before submission", "Electronic claim submission (837) and clearinghouse rejection work", "Eligibility checks tied to scheduled visits", "ERA/EOB payment posting and reconciliation", "Denial review, correction, and appeals", "Secondary billing and patient statements", "Monthly KPI reporting and account review"],
    workflow: ["Free AR & Aging Review under BAA (read-only)", "Findings, scope, and transition plan agreed in writing", "Access, payer enrollments, and EDI/ERA/EFT checks", "Daily billing cadence with rejection and denial queues", "Monthly KPI report and optimization review"],
    kpis: ["First-pass acceptance rate", "Clean claim rate", "Denial rate by reason", "Days in accounts receivable", "Net collection rate"],
    problems: ["Claims sitting unsubmitted for weeks", "Clearinghouse rejections nobody works", "Denials written off instead of appealed", "No visibility into where revenue is stuck"],
    faqs: stdFaq("medical billing") },
  { slug: "medical-coding", name: "Medical Coding Services", icon: "Code2",
    tagline: "Accurate CPT, ICD-10-CM, and HCPCS coding that supports clean claims.",
    intro: "Specialty-aware medical coding support for US practices: encounter review, code assignment support, modifier checks, documentation queries, and coding audits — designed to reduce denials and audit risk without slowing your providers down.",
    whoFor: ["Practices with coding backlogs", "Specialties with complex modifier rules", "Groups preparing for payer audits"],
    included: ["CPT, ICD-10-CM, and HCPCS code review", "Modifier and bundling checks (NCCI-aware)", "Documentation deficiency queries to providers", "Charge capture review against encounter notes", "Periodic coding quality audits with feedback", "Denial root-cause feedback loop to providers"],
    workflow: ["Coding scope and specialty mix review", "Documentation standards agreed with providers", "Daily coding queue with query process", "Audit sampling and feedback reports", "Monthly denial-by-code review"],
    kpis: ["Coding turnaround time", "Query rate and response time", "Denials by coding reason", "Audit accuracy sample results"],
    problems: ["Under-coding that leaves revenue behind", "Modifier errors causing bundling denials", "Documentation that does not support the code billed"],
    faqs: stdFaq("medical coding") },
  { slug: "revenue-cycle-management", name: "Revenue Cycle Management", icon: "RefreshCcw",
    tagline: "The full revenue cycle, managed end to end.",
    intro: "Complete revenue cycle management (RCM) for US doctors and clinics — from eligibility and prior authorization through coding, submission, posting, denials, AR follow-up, and patient billing — one accountable team, one monthly KPI report.",
    whoFor: ["Practices wanting one accountable RCM partner", "Multi-provider and multi-location groups", "Owners who want KPI visibility without building a billing department"],
    included: ["Eligibility verification and prior authorization support", "Coding review and charge entry", "Claim scrubbing, submission, and rejection work", "Payment posting, ERA/EOB reconciliation", "Denial management and appeals", "AR follow-up and old-AR recovery", "Patient statements and billing inquiries support", "Credentialing coordination", "Monthly KPI dashboard and review call"],
    workflow: ["Free AR & Aging Review and revenue-leak findings", "Scope, KPIs, and transition plan in writing", "Onboarding inside your EHR/PM", "Weekly operational queues, monthly KPI review", "Quarterly optimization: payer, coding, and workflow fixes"],
    kpis: ["Net collection rate", "Days in AR", "First-pass acceptance", "Denial rate and overturn rate", "AR over 90 days as % of total"],
    problems: ["Fragmented vendors with no single owner", "Revenue leaks nobody measures", "Old AR quietly aging past timely filing"],
    faqs: stdFaq("revenue cycle management") },
  { slug: "credentialing", name: "Credentialing & Enrollment", icon: "BadgeCheck",
    tagline: "Payer enrollment handled carefully, tracked to approval.",
    intro: "Provider credentialing and payer enrollment support for US practices: CAQH profile maintenance, Medicare PECOS and Medicaid enrollment support, commercial payer applications, recredentialing, and status tracking until approval.",
    whoFor: ["New practices and new providers joining a group", "Practices adding payers or locations", "Groups with lapsed recredentialing deadlines"],
    included: ["CAQH profile setup and maintenance support", "Medicare (PECOS) and Medicaid enrollment support", "Commercial payer applications and follow-up", "Recredentialing and revalidation tracking", "Effective-date and contract status log", "Weekly status updates until approval"],
    workflow: ["Provider documents checklist and gap review", "Applications prepared and submitted", "Payer follow-up cadence with status log", "Approval, effective dates, and EDI enrollment confirmed", "Recredentialing calendar maintained"],
    kpis: ["Applications submitted vs approved", "Days to approval by payer", "Recredentialing deadlines met", "Claims held for enrollment issues"],
    problems: ["Providers seeing patients before enrollment is effective", "Applications stalled with no follow-up", "Missed revalidation deadlines"],
    faqs: stdFaq("credentialing") },
  { slug: "eligibility-prior-authorization", name: "Eligibility & Prior Authorization", icon: "ShieldCheck",
    tagline: "Verify coverage before the visit, not after the denial.",
    intro: "Eligibility and benefits verification plus prior authorization support for US clinics: coverage checks before appointments, deductible and copay clarity for front desk, authorization submissions, and tracking to decision.",
    whoFor: ["High-volume outpatient practices", "Specialties with frequent authorization requirements", "Front desks overloaded with payer calls"],
    included: ["Eligibility and benefits verification before visits", "Deductible, copay, and coinsurance summaries", "Prior authorization submission and follow-up", "Referral tracking support", "Authorization expiry alerts", "Denial prevention feedback to scheduling"],
    workflow: ["Schedule-based verification queue setup", "Payer portal and phone verification cadence", "Authorization submission with clinical packet checklist", "Status tracking to approval or peer-to-peer stage", "Weekly exception report"],
    kpis: ["Eligibility-related denial rate", "Authorizations approved first submission", "Verification completion before visit", "Authorization turnaround time"],
    problems: ["Inactive coverage discovered after service", "Missing authorizations causing write-offs", "Front desk spending hours on payer hold"],
    faqs: stdFaq("eligibility and prior authorization") },
  { slug: "denial-management", name: "Denial Management", icon: "FileWarning",
    tagline: "Every denial worked, root causes fixed.",
    intro: "Structured denial management for US practices: denial categorization by CARC/RARC reason, correction and rebilling, appeals with supporting documentation, and monthly root-cause reporting so the same denial stops repeating.",
    whoFor: ["Practices with rising denial rates", "Groups with large denied-claim backlogs", "Owners who suspect preventable write-offs"],
    included: ["Denial triage by reason code and value", "Corrected claims and rebilling", "Appeals with documentation packets", "Payer follow-up until resolution", "Root-cause analysis by provider, code, and payer", "Prevention recommendations to front desk and coding"],
    workflow: ["Denial inventory and value triage", "Work queues by timely-filing risk", "Appeals and corrected-claim cadence", "Weekly denial aging review", "Monthly root-cause and prevention report"],
    kpis: ["Denial rate", "Overturn rate on appeal", "Denial write-off amount", "Days to denial resolution"],
    problems: ["Denials aging past appeal deadlines", "Same denial repeating every month", "Write-offs taken without an appeal"],
    faqs: stdFaq("denial management") },
  { slug: "ar-recovery", name: "AR Recovery & Follow-Up", icon: "Landmark",
    tagline: "Old AR worked systematically before it expires.",
    intro: "Accounts receivable follow-up and old-AR recovery for US practices: aging-bucket prioritization, payer status checks, corrected claims, appeals, and patient-balance follow-up — starting with a free AR & Aging Review so you see the opportunity first.",
    whoFor: ["Practices with large 60/90/120+ day AR", "Groups switching billing vendors", "Owners unsure what their AR is really worth"],
    included: ["AR aging analysis by payer and bucket", "Claim status follow-up with payers", "Corrected claims and appeals on aged claims", "Timely-filing risk prioritization", "Patient balance follow-up support", "Weekly recovery progress reporting"],
    workflow: ["Free AR & Aging Review under BAA", "Recovery plan by bucket and payer", "Follow-up cadence with documentation", "Appeals and rebilling where supported", "Progress report against agreed targets"],
    kpis: ["AR over 90 days", "Recovery amount by bucket", "Days in AR trend", "Claims resolved vs written off"],
    problems: ["120+ day AR nobody has touched", "Timely-filing deadlines expiring silently", "No honest picture of collectible AR"],
    faqs: stdFaq("AR recovery") },
  { slug: "payment-posting", name: "Payment Posting & Patient Billing", icon: "Wallet",
    tagline: "Payments posted accurately, balances explained clearly.",
    intro: "Payment posting and patient billing support: ERA/EOB posting, contractual adjustment review, secondary billing, patient statements, and balance inquiry support — so your ledger matches the bank and patients understand what they owe.",
    whoFor: ["Practices behind on posting", "Groups with unapplied cash or credit balances", "Clinics wanting clearer patient statements"],
    included: ["ERA (835) and EOB payment posting", "Contractual adjustment and underpayment review", "Secondary and tertiary billing", "Patient statements and payment-plan support", "Credit balance and refund queue review", "Daily reconciliation reporting"],
    workflow: ["ERA/EFT enrollment check", "Daily posting cadence with exception queue", "Underpayment and adjustment review", "Statement cycle management", "Monthly reconciliation sign-off"],
    kpis: ["Posting turnaround time", "Unapplied payments", "Underpayments identified", "Patient balance collection rate"],
    problems: ["Payments posted weeks late", "Underpayments accepted without review", "Patient balances nobody explains or follows up"],
    faqs: stdFaq("payment posting") },
];

export type Specialty = { slug: string; name: string; focus: string; challenges: string[]; notes: string[]; faqs: { q: string; a: string }[] };
const spec = (slug: string, name: string, focus: string, challenges: string[], notes: string[]): Specialty => ({
  slug, name, focus, challenges, notes,
  faqs: [
    { q: `Does OptiRev bill for ${name} practices in the USA?`, a: `Yes — ${name} is one of the specialties we support for US practices, inside your existing EHR, with eligibility, coding review, submission, denials, and AR follow-up under one monthly KPI report.` },
    { q: "How do we start?", a: "With a free AR & Aging Review under a signed BAA and read-only access. You see findings and a written plan before committing to anything." },
    { q: "What will reporting show?", a: "First-pass acceptance, denial rate by reason, days in AR, net collection rate, and AR aging — reviewed monthly with your named account manager." },
  ],
});
export const specialties: Specialty[] = [
  spec("family-medicine", "Family Medicine", "High-volume primary care billing where eligibility accuracy and clean charge capture decide collections.", ["Inactive coverage and eligibility denials", "Preventive vs problem-visit coding confusion", "Chronic care and care-management billing rules"], ["Annual wellness and preventive visit documentation", "Same-day visit + procedure modifier use", "Care-management time documentation"]),
  spec("internal-medicine", "Internal Medicine", "Complex adult medicine with heavy chronic-care, hospital follow-up, and payer-mix billing.", ["Medical necessity documentation for chronic conditions", "Transitional and chronic care management rules", "Medicare Advantage risk and quality documentation"], ["E/M level support in notes", "HCC-relevant diagnosis specificity", "Advance care planning documentation"]),
  spec("cardiology", "Cardiology", "Procedure-heavy billing with diagnostics, imaging, and strict authorization requirements.", ["Prior authorization for advanced imaging and procedures", "Bundling rules for diagnostic testing", "Device and remote-monitoring billing rules"], ["Modifier use with diagnostic procedures", "Supervision and interpretation documentation", "Remote monitoring time and consent records"]),
  spec("orthopedics", "Orthopedics", "Surgical and sports-medicine billing with global periods, DME, and therapy coordination.", ["Global period billing errors", "DME documentation and authorization", "Workers' compensation and auto payer complexity"], ["Surgical package and modifier documentation", "Therapy visit and plan-of-care tracking", "Injection and imaging bundling checks"]),
  spec("mental-behavioral-health", "Mental & Behavioral Health", "Behavioral health billing where credentialing, session documentation, and telehealth rules matter.", ["Provider credentialing by payer and license type", "Session time and code selection accuracy", "Telehealth place-of-service and modifier rules"], ["Psychotherapy time documentation", "Integrated care and collaborative care rules", "Authorization limits and visit caps tracking"]),
  spec("pediatrics", "Pediatrics", "Pediatric billing with vaccines, well-child visits, and Medicaid-heavy payer mix.", ["Vaccine product and administration coding", "Well-child vs sick visit same-day billing", "Medicaid and CHIP enrollment and rules"], ["Immunization registry and VIS documentation", "Developmental screening billing", "Newborn and delivery attendance coding"]),
  spec("general-surgery", "General Surgery", "Surgical billing with pre-authorization, global packages, and assistant/co-surgeon rules.", ["Prior authorization and medical necessity packets", "Global period and staged procedure modifiers", "Assistant-at-surgery payer policies"], ["Operative report support for codes billed", "Multiple procedure reduction awareness", "Post-op visit tracking inside global period"]),
  spec("urgent-care", "Urgent Care", "Fast-turnaround urgent care billing with walk-in volume, procedures, and occupational health.", ["Eligibility checks at walk-in pace", "Procedure and supply charge capture", "Occupational health and employer billing separation"], ["E/M with minor procedure modifier use", "X-ray and lab charge capture", "Self-pay and prompt-pay workflow clarity"]),
];

export type Article = { slug: string; title: string; description: string; date: string; readMins: number; sections: { h: string; body: string[] }[] };
export const articles: Article[] = [
  { slug: "reduce-claim-denials", title: "How to Reduce Claim Denials in Your Practice", description: "A practical denial-reduction playbook for US practice owners: eligibility, coding, authorization, and root-cause reporting.", date: "2026-12-30", readMins: 6, sections: [
    { h: "Most denials are preventable", body: ["Industry denial data consistently shows the largest denial categories are front-end: eligibility, missing authorization, coding and documentation issues, and timely filing. That is good news — front-end causes are fixable with process, not luck.", "Start by categorizing your last 90 days of denials by reason code (CARC/RARC), payer, provider, and dollar value. Fix the top three causes first instead of working denials randomly."] },
    { h: "Verify eligibility before the visit", body: ["Coverage checks before appointments catch inactive plans, wrong payer order, and deductible surprises while there is still time to act. Build a schedule-based verification queue and measure the percentage of visits verified before service."] },
    { h: "Tighten coding and documentation", body: ["Modifier errors, bundling issues, and notes that do not support the code billed drive a large share of denials. A short provider query process and monthly denial-by-code feedback loop prevents repeats."] },
    { h: "Work denials by value and deadline", body: ["Prioritize denied claims by dollar value and appeal deadline, not by date alone. Track overturn rate and write-offs separately — a denial written off without appeal should be a visible decision, not a default."] },
    { h: "Measure monthly", body: ["Report denial rate, overturn rate, and write-off dollars every month with root causes. If the same denial appears three months in a row, it is a workflow problem, and it should have an owner and a fix date."] },
  ]},
  { slug: "ar-aging-explained", title: "AR Aging Explained for Practice Owners", description: "What your AR aging report really means, which buckets matter, and how to judge whether old AR is collectible.", date: "2026-12-30", readMins: 5, sections: [
    { h: "What AR aging shows", body: ["Accounts receivable aging groups unpaid claims by how long they have been outstanding — typically 0–30, 31–60, 61–90, 91–120, and 120+ days. The older the bucket, the lower the realistic collection probability and the closer timely-filing and appeal deadlines become."] },
    { h: "The buckets that deserve attention", body: ["A healthy practice keeps most AR in the first two buckets. A growing 90+ day balance usually means follow-up capacity, denial work, or credentialing issues — not payer behavior alone. Review aging by payer, because one payer's problem often hides inside a practice-wide average."] },
    { h: "Days in AR", body: ["Days in AR estimates how long revenue stays uncollected. Track the trend monthly alongside net collection rate; a falling days-in-AR with stable collections is real progress, while write-off-driven improvement is not."] },
    { h: "What to do with old AR", body: ["Triage old AR by payer, value, and deadline. Correct and rebill where documentation supports it, appeal where policy allows, and make write-off decisions explicitly. A structured AR review gives you an honest collectible estimate before you invest in recovery work."] },
  ]},
  { slug: "credentialing-checklist", title: "Credentialing Checklist for US Practices", description: "Documents, CAQH, PECOS, and payer enrollment steps US practices should prepare before credentialing starts.", date: "2026-12-30", readMins: 6, sections: [
    { h: "Gather provider documents first", body: ["Most credentialing delays start with missing documents: license, DEA (where applicable), malpractice certificate, CV with work history, board certifications, W-9, and practice tax ID details. Assemble a complete packet per provider before submitting anything."] },
    { h: "CAQH, PECOS, and Medicaid", body: ["Keep the CAQH profile current and attested — many commercial payers pull from it. Medicare enrollment runs through PECOS, and Medicaid enrollment is state-specific. Track revalidation and recredentialing dates on a calendar with advance alerts."] },
    { h: "Commercial payer applications", body: ["Each payer has its own application, contract, and effective-date process. Log submission dates, follow up on a fixed cadence, and confirm effective dates in writing before scheduling patients under that payer."] },
    { h: "After approval", body: ["Confirm EDI enrollment, ERA/EFT setup, fee schedule loading, and directory listings. Credentialing is only finished when claims can be submitted and paid electronically."] },
  ]},
  { slug: "switch-billing-companies", title: "How to Switch Medical Billing Companies Without Cash-Flow Disruption", description: "A step-by-step transition guide for US practices changing billing vendors or bringing billing in-house.", date: "2026-12-30", readMins: 7, sections: [
    { h: "Start with an honest AR picture", body: ["Before switching, get an AR aging and denial summary from your current setup. Know what is collectible, what is near deadline, and who owns old AR after the switch — in writing."] },
    { h: "Protect access and data", body: ["List every system involved: EHR/PM, clearinghouse, payer portals, ERA/EFT enrollments. Plan access changes so claims keep flowing during transition, and sign a BAA with the new vendor before any data access."] },
    { h: "Run a parallel transition", body: ["Agree a cutover date, charge-entry ownership by date of service, and daily submission checks during the first weeks. The goal is simple: no claim sits unsubmitted because two teams each thought the other had it."] },
    { h: "Measure the first 90 days", body: ["Track first-pass acceptance, denial rate, days in AR, and collections weekly during transition, then monthly. A good vendor reports these proactively and explains variances without being asked."] },
  ]},
];

export const generalFaqs = [
  { group: "Services", q: "Which services does OptiRev provide?", a: "Medical billing, medical coding, full revenue cycle management, credentialing and enrollment, eligibility and prior authorization, denial management, AR recovery, and payment posting with patient billing — for doctors and clinics in the USA." },
  { group: "Services", q: "Do you work inside our existing EHR?", a: "Yes, wherever access allows. Keeping your current EHR/PM avoids a forced software migration. Tell us your system during the free review and we will confirm workflow fit in writing." },
  { group: "Pricing", q: "How much does OptiRev cost?", a: "We offer percentage-of-collections, dedicated-resource, and fixed-monthly models. The right model and rate depend on specialty, claim volume, and scope, and are confirmed in writing after your free AR & Aging Review." },
  { group: "Pricing", q: "Is the AR & Aging Review really free?", a: "Yes. The review is complimentary and without obligation. A BAA is signed first, access is read-only, and the findings are yours to keep whether or not you engage us." },
  { group: "Transition", q: "Will switching disrupt our cash flow?", a: "Transitions are planned with a written cutover plan: charge ownership by date, daily submission checks, and old-AR ownership agreed in advance, so claims keep moving throughout." },
  { group: "Transition", q: "What happens to our old AR?", a: "Old AR is inventoried during the free review and worked under an agreed recovery plan prioritized by value and timely-filing deadlines." },
  { group: "Security", q: "How do you handle patient data?", a: "A Business Associate Agreement is signed before any data access. Access uses named logins with role-based permissions, and we follow HIPAA-aligned administrative and technical safeguards. Please never submit patient information through website forms." },
  { group: "Reporting", q: "What reports will we receive?", a: "A monthly KPI report — first-pass acceptance, denial rate by reason, days in AR, net collection rate, and AR aging — reviewed with your named account manager." },
  { group: "Reporting", q: "Who is our point of contact?", a: "A named account manager who knows your practice, supported by the billing team working your queues." },
];
