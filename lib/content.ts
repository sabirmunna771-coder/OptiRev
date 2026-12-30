export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://optirevhealthcare.com";
export const CONTACT_EMAIL = "contact@optirevhealthcare.com";
export const BUSINESS_HOURS = "Monday to Friday, US business hours";
// Stable Unsplash photo URLs (verified 200 on 2026-12-30). Swap for real
// practice/team photos when the owner provides them.
export const PHOTOS = {
  hero: { src: "https://images.unsplash.com/photo-1666214280557-f1b5022eb634?auto=format&fit=crop&w=1400&q=80", alt: "Doctor talking with a patient in an exam room" },
  billingTeam: { src: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=1400&q=80", alt: "Billing team member reviewing practice reports on a laptop" },
  frontDesk: { src: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1400&q=80", alt: "Clinician checking patient information on a tablet" },
  doctor: { src: "https://images.unsplash.com/photo-1550831107-1553da8c8464?auto=format&fit=crop&w=1400&q=80", alt: "Doctor reviewing a chart with a patient" },
  clinic: { src: "https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?auto=format&fit=crop&w=1400&q=80", alt: "Medical team working in a clinic" },
};
// [CONFIRM] Owner to confirm before launch: pricing rates, US phone number,
// publishable proof/testimonials, team certifications, contract terms.

export type Service = {
  slug: string; name: string; icon: string; tagline: string; intro: string;
  whoFor: string[]; included: string[]; workflow: string[]; kpis: string[];
  problems: string[]; faqs: { q: string; a: string }[];
};
const stdFaq = (name: string) => [
  { q: `Can OptiRev provide ${name} inside our existing EHR?`, a: "Yes. We log in to the EHR/PM you already use, so your front desk keeps working the way it does today. Tell us which system you are on during the free review and we will confirm in writing how the workflow fits." },
  { q: "How does onboarding start?", a: "We start with the free AR & Aging Review. You sign a BAA first, we get read-only access, and we show you what we find before anyone talks about a contract. If you decide to move ahead, you get a named account manager and a written transition plan with dates." },
  { q: "What reporting will we receive?", a: "Once a month you get a KPI report with the numbers on this page, plus a list of open items and denials still being worked. Your account manager walks through it with you on a call. You should never have to guess what a number means." },
  { q: "How is pricing set?", a: "It depends on your specialty, claim volume, and how much of the cycle you want us to run. After the free review we put the model and the exact rate in writing. We would rather quote your practice properly than publish a headline rate that does not fit." },
];
export const services: Service[] = [
  { slug: "medical-billing", name: "Medical Billing Services", icon: "ReceiptText",
    tagline: "Clean claims, submitted on time, followed up until paid.",
    intro: "We run day-to-day billing for independent US practices. Charges get reviewed before claims go out, rejections get worked the same week, and denials get followed up with payer reference numbers logged, so nothing sits in a queue because nobody owned it. You work with a named account manager, and once a month we go through the numbers together.",
    whoFor: ["Independent physician practices and clinics", "Practice managers tired of claim backlogs", "Groups switching from in-house billing or another vendor"],
    included: ["Charge entry review and claim scrubbing before submission", "Electronic claim submission (837) and clearinghouse rejection work", "Eligibility checks tied to scheduled visits", "ERA/EOB payment posting and reconciliation", "Denial review, correction, and appeals", "Secondary billing and patient statements", "Monthly KPI reporting and account review"],
    workflow: ["Free AR & Aging Review under BAA (read-only)", "Findings, scope, and transition plan agreed in writing", "Access, payer enrollments, and EDI/ERA/EFT checks", "Daily billing cadence with rejection and denial queues", "Monthly KPI report and optimization review"],
    kpis: ["First-pass acceptance rate", "Clean claim rate", "Denial rate by reason", "Days in accounts receivable", "Net collection rate"],
    problems: ["Claims sitting unsubmitted for weeks", "Clearinghouse rejections nobody works", "Denials written off instead of appealed", "No visibility into where revenue is stuck"],
    faqs: stdFaq("medical billing") },
  { slug: "medical-coding", name: "Medical Coding Services", icon: "Code2",
    tagline: "Accurate CPT, ICD-10-CM, and HCPCS coding that supports clean claims.",
    intro: "Coding support for practices where the notes are good but the claims keep coming back. We review encounters, check modifiers and bundling, and send providers short documentation queries when a note does not support the code. The aim is fewer denials and less audit risk, without adding another task to your providers' day.",
    whoFor: ["Practices with coding backlogs", "Specialties with complex modifier rules", "Groups preparing for payer audits"],
    included: ["CPT, ICD-10-CM, and HCPCS code review", "Modifier and bundling checks (NCCI-aware)", "Documentation deficiency queries to providers", "Charge capture review against encounter notes", "Periodic coding quality audits with feedback", "Denial root-cause feedback loop to providers"],
    workflow: ["Coding scope and specialty mix review", "Documentation standards agreed with providers", "Daily coding queue with query process", "Audit sampling and feedback reports", "Monthly denial-by-code review"],
    kpis: ["Coding turnaround time", "Query rate and response time", "Denials by coding reason", "Audit accuracy sample results"],
    problems: ["Under-coding that leaves revenue behind", "Modifier errors causing bundling denials", "Documentation that does not support the code billed"],
    faqs: stdFaq("medical coding") },
  { slug: "revenue-cycle-management", name: "Revenue Cycle Management", icon: "RefreshCcw",
    tagline: "The full revenue cycle, managed end to end.",
    intro: "One team runs your whole revenue cycle: eligibility checks before visits, authorizations, coding review, claim submission, payment posting, denial work, AR follow-up, and patient statements. When something goes wrong, there is one place to call and one monthly report that shows where the money is.",
    whoFor: ["Practices wanting one accountable RCM partner", "Multi-provider and multi-location groups", "Owners who want KPI visibility without building a billing department"],
    included: ["Eligibility verification and prior authorization support", "Coding review and charge entry", "Claim scrubbing, submission, and rejection work", "Payment posting, ERA/EOB reconciliation", "Denial management and appeals", "AR follow-up and old-AR recovery", "Patient statements and billing inquiries support", "Credentialing coordination", "Monthly KPI dashboard and review call"],
    workflow: ["Free AR & Aging Review and revenue-leak findings", "Scope, KPIs, and transition plan in writing", "Onboarding inside your EHR/PM", "Weekly operational queues, monthly KPI review", "Quarterly optimization: payer, coding, and workflow fixes"],
    kpis: ["Net collection rate", "Days in AR", "First-pass acceptance", "Denial rate and overturn rate", "AR over 90 days as % of total"],
    problems: ["Fragmented vendors with no single owner", "Revenue leaks nobody measures", "Old AR quietly aging past timely filing"],
    faqs: stdFaq("revenue cycle management") },
  { slug: "credentialing", name: "Credentialing & Enrollment", icon: "BadgeCheck",
    tagline: "Payer enrollment handled carefully, tracked to approval.",
    intro: "Credentialing is slow, fiddly work, and a missed date can hold up a provider's start or stop claims from paying. We keep CAQH profiles current, handle PECOS and Medicaid enrollment steps, submit commercial payer applications, and track every follow-up date until the approval letter arrives.",
    whoFor: ["New practices and new providers joining a group", "Practices adding payers or locations", "Groups with lapsed recredentialing deadlines"],
    included: ["CAQH profile setup and maintenance support", "Medicare (PECOS) and Medicaid enrollment support", "Commercial payer applications and follow-up", "Recredentialing and revalidation tracking", "Effective-date and contract status log", "Weekly status updates until approval"],
    workflow: ["Provider documents checklist and gap review", "Applications prepared and submitted", "Payer follow-up cadence with status log", "Approval, effective dates, and EDI enrollment confirmed", "Recredentialing calendar maintained"],
    kpis: ["Applications submitted vs approved", "Days to approval by payer", "Recredentialing deadlines met", "Claims held for enrollment issues"],
    problems: ["Providers seeing patients before enrollment is effective", "Applications stalled with no follow-up", "Missed revalidation deadlines"],
    faqs: stdFaq("credentialing") },
  { slug: "eligibility-prior-authorization", name: "Eligibility & Prior Authorization", icon: "ShieldCheck",
    tagline: "Verify coverage before the visit, not after the denial.",
    intro: "Most eligibility denials are avoidable. We check coverage before the appointment, flag inactive plans and deductible amounts for your front desk, submit prior authorizations with the clinical packet attached, and track each one to a decision. Your staff spends less time on hold with payers.",
    whoFor: ["High-volume outpatient practices", "Specialties with frequent authorization requirements", "Front desks overloaded with payer calls"],
    included: ["Eligibility and benefits verification before visits", "Deductible, copay, and coinsurance summaries", "Prior authorization submission and follow-up", "Referral tracking support", "Authorization expiry alerts", "Denial prevention feedback to scheduling"],
    workflow: ["Schedule-based verification queue setup", "Payer portal and phone verification cadence", "Authorization submission with clinical packet checklist", "Status tracking to approval or peer-to-peer stage", "Weekly exception report"],
    kpis: ["Eligibility-related denial rate", "Authorizations approved first submission", "Verification completion before visit", "Authorization turnaround time"],
    problems: ["Inactive coverage discovered after service", "Missing authorizations causing write-offs", "Front desk spending hours on payer hold"],
    faqs: stdFaq("eligibility and prior authorization") },
  { slug: "denial-management", name: "Denial Management", icon: "FileWarning",
    tagline: "Every denial worked, root causes fixed.",
    intro: "Denials get sorted by reason code and dollar value, then worked in deadline order. Some need a corrected claim, some need an appeal with records attached, and some should never have happened. Each month we show you the root causes so the same denial stops showing up.",
    whoFor: ["Practices with rising denial rates", "Groups with large denied-claim backlogs", "Owners who suspect preventable write-offs"],
    included: ["Denial triage by reason code and value", "Corrected claims and rebilling", "Appeals with documentation packets", "Payer follow-up until resolution", "Root-cause analysis by provider, code, and payer", "Prevention recommendations to front desk and coding"],
    workflow: ["Denial inventory and value triage", "Work queues by timely-filing risk", "Appeals and corrected-claim cadence", "Weekly denial aging review", "Monthly root-cause and prevention report"],
    kpis: ["Denial rate", "Overturn rate on appeal", "Denial write-off amount", "Days to denial resolution"],
    problems: ["Denials aging past appeal deadlines", "Same denial repeating every month", "Write-offs taken without an appeal"],
    faqs: stdFaq("denial management") },
  { slug: "ar-recovery", name: "AR Recovery & Follow-Up", icon: "Landmark",
    tagline: "Old AR worked systematically before it expires.",
    intro: "Old AR does not get more collectible with time. We work your aging buckets in order, check claim status with payers, rebill or appeal where the documentation supports it, and report what was recovered each week. It starts with a free AR & Aging Review, so you see an honest estimate before you pay for recovery work.",
    whoFor: ["Practices with large 60/90/120+ day AR", "Groups switching billing vendors", "Owners unsure what their AR is really worth"],
    included: ["AR aging analysis by payer and bucket", "Claim status follow-up with payers", "Corrected claims and appeals on aged claims", "Timely-filing risk prioritization", "Patient balance follow-up support", "Weekly recovery progress reporting"],
    workflow: ["Free AR & Aging Review under BAA", "Recovery plan by bucket and payer", "Follow-up cadence with documentation", "Appeals and rebilling where supported", "Progress report against agreed targets"],
    kpis: ["AR over 90 days", "Recovery amount by bucket", "Days in AR trend", "Claims resolved vs written off"],
    problems: ["120+ day AR nobody has touched", "Timely-filing deadlines expiring silently", "No honest picture of collectible AR"],
    faqs: stdFaq("AR recovery") },
  { slug: "payment-posting", name: "Payment Posting & Patient Billing", icon: "Wallet",
    tagline: "Payments posted accurately, balances explained clearly.",
    intro: "Payments posted promptly and reconciled to bank deposits, so your ledger matches reality. We post ERAs and EOBs, question contractual adjustments that look wrong, bill secondary payers, and send patient statements that explain the balance in plain language.",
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
    { q: `Does OptiRev bill for ${name} practices in the USA?`, a: `Yes. We bill for ${name} practices across the USA, inside the EHR you already use. Eligibility, coding review, submission, denials, and AR follow-up sit with one team, and you see the results in one monthly report.` },
    { q: "How do we start?", a: "With the free AR & Aging Review. BAA first, read-only access, and you see the findings and a written plan before you commit to anything." },
    { q: "What will reporting show?", a: "First-pass acceptance, denials by reason, days in AR, net collection rate, and your aging buckets. Your account manager reviews the report with you every month and flags what needs attention." },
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
    { h: "Most denials are preventable", body: ["Look at where denials actually come from and a pattern shows up fast: inactive coverage, a missing authorization, a modifier the note does not support, a claim filed too late. These are front-end problems. That is the good news, because front-end problems respond to process.", "Pull your last 90 days of denials and sort them by reason code (CARC/RARC), payer, provider, and dollar value. Then fix the top three causes. Working denials in random order feels busy and changes very little.", "Example (hypothetical): a four-provider family practice finds that a third of its denied dollars are eligibility related. Moving verification to two days before the visit, instead of at check-in, gives the front desk time to call patients whose coverage has lapsed. The denial category shrinks within two billing cycles."] },
    { h: "Verify eligibility before the visit", body: ["Checking coverage before the appointment catches inactive plans, wrong payer order, and big unmet deductibles while there is still time to do something about it. Work from the schedule, verify a couple of days ahead, and track one number: what percentage of visits were verified before the patient arrived."] },
    { h: "Tighten coding and documentation", body: ["A note that does not support the code billed will deny, and so will a modifier used out of habit. Keep provider queries short and specific, and feed denial-by-code results back to providers monthly. People fix what they can see."] },
    { h: "Work denials by value and deadline", body: ["Sort denied claims by dollar value and appeal deadline. Date order alone buries large claims until they expire. Track your overturn rate, and track write-offs separately. Writing off a denial without an appeal should be a decision someone made on purpose, with a reason attached."] },
    { h: "Measure monthly", body: ["Every month, look at denial rate, overturn rate, and write-off dollars together, with root causes named. If the same denial shows up three months running, it is a workflow problem. Give it an owner and a fix date."] },
  ]},
  { slug: "ar-aging-explained", title: "AR Aging Explained for Practice Owners", description: "What your AR aging report really means, which buckets matter, and how to judge whether old AR is collectible.", date: "2026-12-30", readMins: 5, sections: [
    { h: "What AR aging shows", body: ["Your AR aging report groups unpaid claims by how long they have been sitting there: 0 to 30 days, 31 to 60, 61 to 90, 91 to 120, and over 120. The older a claim gets, the less likely it is to pay, and the closer you get to timely-filing and appeal deadlines that end the conversation entirely."] },
    { h: "The buckets that deserve attention", body: ["In a healthy practice, most AR sits in the first two buckets. When the 90+ day balance keeps growing, the cause is usually follow-up capacity, unworked denials, or a credentialing problem. Payers get blamed for all of it, but they rarely deserve all of it. Always split aging by payer. One payer's mess hides easily inside a practice-wide average.", "Example (hypothetical): a practice sees total AR holding steady and feels fine, until the by-payer view shows one commercial payer's 90+ bucket doubling while Medicare stays clean. That points to a specific enrollment or authorization issue, not a general billing problem."] },
    { h: "Days in AR", body: ["Days in AR estimates how long your revenue stays uncollected. Watch the trend next to net collection rate. Days in AR falling while collections hold steady is real progress. Days in AR falling because someone wrote off a pile of old claims is housekeeping, and it should be labelled that way."] },
    { h: "What to do with old AR", body: ["Sort old AR by payer, value, and deadline. Rebill where the documentation supports a corrected claim, appeal where payer policy allows it, and make write-off calls explicitly. Before paying anyone to chase old AR, get an honest estimate of what is still collectible. That is what our free review is for."] },
  ]},
  { slug: "credentialing-checklist", title: "Credentialing Checklist for US Practices", description: "Documents, CAQH, PECOS, and payer enrollment steps US practices should prepare before credentialing starts.", date: "2026-12-30", readMins: 6, sections: [
    { h: "Gather provider documents first", body: ["Most credentialing delays start before anything is submitted. A missing malpractice certificate, an old CV, a DEA number nobody can find. Put together one complete packet per provider first: license, DEA where it applies, malpractice certificate, CV with work history, board certifications, W-9, and the practice tax ID."] },
    { h: "CAQH, PECOS, and Medicaid", body: ["Keep the CAQH profile current and attested, because many commercial payers pull from it and an expired attestation quietly stalls applications. Medicare enrollment runs through PECOS. Medicaid is state by state, and every state has its own quirks. Put revalidation and recredentialing dates on a calendar with alerts well ahead of the deadline."] },
    { h: "Commercial payer applications", body: ["Every payer has its own application, its own contract, and its own idea of how long approval takes. Log submission dates, follow up on a set cadence, and get the effective date confirmed in writing before you schedule that payer's patients. Seeing patients before the effective date is how practices end up working for free."] },
    { h: "After approval", body: ["Approval is not the finish line. Confirm EDI enrollment, ERA and EFT setup, fee schedule loading, and the payer directory listing. Credentialing is done when claims go out electronically and money comes back the same way."] },
  ]},
  { slug: "switch-billing-companies", title: "How to Switch Medical Billing Companies Without Cash-Flow Disruption", description: "A step-by-step transition guide for US practices changing billing vendors or bringing billing in-house.", date: "2026-12-30", readMins: 7, sections: [
    { h: "Start with an honest AR picture", body: ["Before you switch, get an AR aging report and a denial summary out of your current setup. You need to know what looks collectible, what is close to a deadline, and who owns the old AR after the switch. Get that last part in writing. It is the question everyone forgets to ask."] },
    { h: "Protect access and data", body: ["List every system involved: EHR/PM, clearinghouse, payer portals, ERA and EFT enrollments. Plan access changes so claims keep flowing while people come and go. And sign a BAA with the new vendor before they touch any data."] },
    { h: "Run a parallel transition", body: ["Agree on a cutover date and who owns charge entry for each date of service. Check submissions daily for the first few weeks. The failure mode to avoid is simple: a claim nobody submitted because each team thought the other had it."] },
    { h: "Measure the first 90 days", body: ["Watch first-pass acceptance, denial rate, days in AR, and collections weekly during the transition, then monthly once things settle. A good vendor brings these numbers to you and explains the wobbles without being asked. If you have to chase your own report, that tells you something."] },
  ]},
];

export const generalFaqs = [
  { group: "Services", q: "Which services does OptiRev provide?", a: "Medical billing and coding, full revenue cycle management, credentialing and enrollment, eligibility and prior authorization, denial management, AR recovery, and payment posting with patient billing. We work with doctors and clinics across the USA. Take the whole cycle or just the part that is hurting." },
  { group: "Services", q: "Do you work inside our existing EHR?", a: "Yes. We work in the system you already have, so your team does not have to learn new software or move records. Tell us what you use during the free review and we will confirm the fit in writing." },
  { group: "Pricing", q: "How much does OptiRev cost?", a: "Three models: a percentage of collections, a dedicated billing resource, or a fixed monthly fee. Which one fits depends on your specialty, claim volume, and scope. After the free review, your exact rate goes in writing before you sign anything." },
  { group: "Pricing", q: "Is the AR & Aging Review really free?", a: "Yes, it is free and there is no obligation attached. We sign a BAA first, access is read-only, and the findings are yours to keep either way. Plenty of practices use the report to fix things in-house. That is fine." },
  { group: "Transition", q: "Will switching disrupt our cash flow?", a: "That is the main thing a transition plan protects. We agree who owns charges by date of service, check submissions daily at first, and settle old-AR ownership up front. Claims keep going out while the handover happens behind the scenes." },
  { group: "Transition", q: "What happens to our old AR?", a: "We inventory it during the free review, then work it under an agreed plan, highest value and closest deadline first. You will know what we think is collectible before recovery work starts." },
  { group: "Security", q: "How do you handle patient data?", a: "Carefully, and under a signed Business Associate Agreement before anyone gets access. Logins are named, permissions are role-based, and we follow HIPAA-aligned safeguards. One request from our side: never send patient information through a website form or regular email." },
  { group: "Reporting", q: "What reports will we receive?", a: "A monthly report covering first-pass acceptance, denials by reason, days in AR, net collection rate, and aging buckets. Your account manager reviews it with you on a call and tells you plainly what improved and what did not." },
  { group: "Reporting", q: "Who is our point of contact?", a: "A named account manager who knows your practice, your payers, and your providers. Behind them is the team working your queues. You will not be explaining your practice from scratch to a support inbox." },
];
