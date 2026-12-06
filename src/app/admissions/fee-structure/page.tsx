import type { Metadata } from "next";
import Link from "next/link";
import { AccordionGroup, type AccordionItemData } from "@/components/ui/AccordionGroup";
import { CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";

export const metadata: Metadata = {
  title: "Fee Structure — Programs & Optionals 2025–26",
  description:
    "Official KSG India UPSC & State PCS fee structure 2025–26: GSFC (₹1,57,000 Offline / ₹1,00,000 + GST Online Weekend), AFC (₹2,24,000), Optionals (PSIR/Sociology/Geography/History), Test Series, Prayas MPPSC, installments & scholarships.",
  alternates: {
    canonical: "/admissions/fee-structure",
  },
  openGraph: {
    title: "Fee Structure — Programs & Optionals 2025–26 | KSG India",
    description:
      "Compare KSG India GS Foundation, Advance Foundation, Optional subjects, Test Series, and Prayas MPPSC fees along with installment and scholarship notes.",
    url: "/admissions/fee-structure",
    type: "website",
  },
};

const CORE_PROGRAM_FEES = [
  {
    program: "General Studies Foundation Course (GSFC)",
    code: "GSFC",
    duration: "9–12 Months",
    mode: "Offline Classroom (All Campuses) / Online Weekend (KOL)",
    fee: "₹1,57,000 Offline / ₹1,00,000 + GST Online Weekend",
    notes: "Includes Prelims, Mains, CSAT, study booklets & AWSDP+ orientation",
    href: "/courses/gs-foundation",
  },
  {
    program: "Advance Foundation Course (AFC)",
    code: "AFC",
    duration: "24 Months",
    mode: "Offline Classroom (Delhi ORN, Mukherjee Nagar & Regional Hubs)",
    fee: "₹2,24,000 (incl. GST)",
    notes: "Two-year NEEV NCERT + GS I–IV + CSAT + PTS & MTS coverage",
    href: "/courses/advance-foundation",
  },
  {
    program: "KSG Online Learning (KOL)",
    code: "KOL",
    duration: "12 Months",
    mode: "Live Interactive Online (ksglive.com)",
    fee: "₹1,00,000 + GST",
    notes: "Live Delhi classroom stream, recorded archive & digital evaluation",
    href: "/courses/kol-online",
  },
  {
    program: "Prayas — KSG MPPSC Integrated Program",
    code: "PRAYAS",
    duration: "10 Months",
    mode: "Offline Classroom (Bhopal & Indore) / Online Track",
    fee: "₹1,25,000 Offline (₹45,000 Online Modular Track)",
    notes: "MPPSC Prelims, Mains Paper I–VI & Mock Interview mentorship",
    href: "/courses/prayas-ksg-mppsc",
  },
  {
    program: "Personalized Mentorship Program (PMP)",
    code: "PMP",
    duration: "8 Months",
    mode: "Hybrid (Delhi NCR & KOL Online)",
    fee: "₹68,000",
    notes: "1-on-1 dedicated mentor with 20+ structured sessions/month",
    href: "/courses/pmp-mentorship",
  },
  {
    program: "NEEV — Class VI–XII NCERT Foundation",
    code: "NEEV",
    duration: "4 Months",
    mode: "Hybrid (Offline & KOL Online)",
    fee: "₹24,000",
    notes: "Complete Class VI–XII NCERT conceptual synthesis & workbooks",
    href: "/courses/neev-ncert",
  },
  {
    program: "CBOP — Competency-Based Output Program",
    code: "CBOP",
    duration: "5 Months",
    mode: "Hybrid (Delhi NCR & KOL Online)",
    fee: "₹25,000",
    notes: "Mains answer structuring, data banks & timed output drills",
    href: "/courses/cbop",
  },
  {
    program: "PT-Shala Prelims Readiness Program",
    code: "PT-SHALA",
    duration: "4 Months",
    mode: "Offline + KOL Online",
    fee: "₹18,000",
    notes: "High-yield static revision, 18-month current affairs & CSAT",
    href: "/courses/pt-shala",
  },
  {
    program: "PYQs with Dr. A.R. Khan",
    code: "PYQ-ARK",
    duration: "3 Months",
    mode: "KOL Online + Delhi ORN",
    fee: "₹12,000",
    notes: "10+ year Prelims & Mains PYQ trend deconstruction seminar",
    href: "/courses/pyqs-with-dr-a-r-khan",
  },
  {
    program: "Nitya Parikshan Daily Assessment Track",
    code: "NITYA",
    duration: "6 Months",
    mode: "Online (ksglive.com)",
    fee: "₹6,000",
    notes: "Daily UPSC-grade MCQs & weekend cumulative scorecards",
    href: "/courses/nitya-parikshan",
  },
] as const;

const OPTIONAL_AND_TEST_FEES = [
  {
    item: "Optional Subject Coaching — PSIR / Sociology / Geography",
    category: "Optional",
    deliverables: "Paper I & II complete coverage + 14 sectional & full tests",
    fee: "₹40,000 + GST",
  },
  {
    item: "Optional Subject Coaching — History",
    category: "Optional",
    deliverables: "Paper I & II historiography, map drills & 12 evaluated tests",
    fee: "₹20,000 + GST",
  },
  {
    item: "KSG Prelims Test Series (PTS)",
    category: "Test Series",
    deliverables: "32 Tests (Sectional, Current Affairs, CSAT & Full-Length)",
    fee: "₹12,000",
  },
  {
    item: "KSG Mains Test Series (MTS)",
    category: "Test Series",
    deliverables: "20 Tests with 48-hour faculty evaluation & 1-on-1 debrief",
    fee: "₹28,000",
  },
  {
    item: "Integrated Prelims + Mains Test Series (PTS + MTS)",
    category: "Test Series Bundle",
    deliverables: "52 Tests combined (32 Prelims PTS + 20 Mains MTS)",
    fee: "₹30,000",
  },
  {
    item: "AWSDP+ Daily Answer Writing Sprint",
    category: "Answer Writing",
    deliverables: "120 daily prompts (EN / हिन्दी) with rubric & model synopsis",
    fee: "₹14,500",
  },
] as const;

const FEE_FAQS: Array<AccordionItemData & { defaultOpen?: boolean }> = [
  {
    id: "fee-gst",
    title: "Which programs have GST included vs. '+ GST' added at billing?",
    body: "Advance Foundation Course (AFC) at ₹2,24,000 and GSFC Offline at ₹1,57,000 are quoted as consolidated campus package figures as listed above, while KOL Online (₹1,00,000 + GST) and Optional courses (PSIR/Sociology/Geography ₹40,000 + GST; History ₹20,000 + GST) attract applicable GST on the invoice. Always confirm the final GST invoice breakdown with your center counselor before transfer.",
    defaultOpen: true,
  },
  {
    id: "fee-installment",
    title: "How does the 2-stage and 3-stage fee installment plan work?",
    body: "Aspirants enrolling in GSFC, AFC, or Prayas MPPSC can opt for a 2-part or 3-part monthly installment schedule at the time of seat confirmation. Stage 1 reserves your batch seat and activates ksglive.com access, with remaining tranches scheduled at 30-day and 60-day intervals.",
  },
  {
    id: "fee-scholarship",
    title: "How can I apply for a KSG Scholarship or merit fee waiver?",
    body: "KSG conducts periodic Scholarship Aptitude Tests offering up to 30% tuition waiver on Foundation tracks, alongside merit concessions for university rank holders and returning KSG test-series alumni. Call 9654376543 or visit /contact to register for the upcoming scholarship window.",
  },
  {
    id: "fee-bundle",
    title: "Why choose Integrated PTS + MTS (₹30,000) instead of separate test series?",
    body: "Enrolling separately in Prelims PTS (₹12,000) and Mains MTS (₹28,000) totals ₹40,000. The Integrated PTS + MTS bundle covers all 52 tests at ₹30,000—saving ₹10,000 while keeping your Prelims and Mains analytics unified.",
  },
];

export default function FeeStructurePage() {
  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Admissions", href: "/admissions" },
                { label: "Fee Structure" },
              ]}
            />
            <SectionHeader
              as="h1"
              eyebrow="TRANSPARENT PROGRAM FEES · 2025–26"
              title="Fee Structure — Programs & Optionals 2025–26"
              subtitle="Complete fee schedule for KSG India UPSC Civil Services programs, Optional subjects, Prelims & Mains Test Series, and Prayas MPPSC across offline campuses and KOL Online."
            />
            <div className="row-wrap" style={{ paddingTop: 4 }}>
              <ButtonLink href="/admissions/pay-fees" variant="primary">
                Proceed to Pay Fees
              </ButtonLink>
              <ButtonLink href="/admissions" variant="secondary">
                Back to Admissions Overview
              </ButtonLink>
              <ButtonLink href="/contact" variant="accent">
                Ask About Scholarships &amp; EMI
              </ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Core UPSC and State PCS fee table">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="FOUNDATION &amp; MENTORSHIP TRACKS"
            title="GS Foundation (GSFC), AFC, Prayas MPPSC &amp; Mentorship Fees"
            subtitle="All fees are listed in Indian Rupees (INR). Offline classroom fees apply across Delhi ORN, Mukherjee Nagar, Bhopal, Indore, Jaipur, Patna, Bengaluru, and Kolkata as per batch availability."
          />

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Program</th>
                  <th scope="col">Duration</th>
                  <th scope="col">Delivery Mode</th>
                  <th scope="col">Fee (2025–26)</th>
                  <th scope="col">Included Academic Coverage</th>
                </tr>
              </thead>
              <tbody>
                {CORE_PROGRAM_FEES.map((row) => (
                  <tr key={row.code}>
                    <td>
                      <div className="stack-sm" style={{ gap: 4 }}>
                        <span className="mono-meta">{row.code}</span>
                        <Link href={row.href} style={{ fontWeight: 600 }}>
                          {row.program}
                        </Link>
                      </div>
                    </td>
                    <td className="tabular-nums">{row.duration}</td>
                    <td className="muted-copy" style={{ fontSize: "0.875rem" }}>
                      {row.mode}
                    </td>
                    <td className="tabular-nums" style={{ fontWeight: 700, color: "var(--color-primary)" }}>
                      {row.fee}
                    </td>
                    <td className="muted-copy" style={{ fontSize: "0.875rem" }}>
                      {row.notes}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Optional subjects and test series fee table">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="OPTIONALS &amp; EVALUATION SERIES"
            title="Optional Subjects &amp; Test Series Fee Schedule"
            subtitle="Structured coaching for UPSC Mains Optional papers alongside Prelims PTS, Mains MTS, and AWSDP+ daily answer writing."
          />

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Program / Subject</th>
                  <th scope="col">Category</th>
                  <th scope="col">Deliverables &amp; Evaluation</th>
                  <th scope="col">Fee (2025–26)</th>
                </tr>
              </thead>
              <tbody>
                {OPTIONAL_AND_TEST_FEES.map((row) => (
                  <tr key={row.item}>
                    <td style={{ fontWeight: 600 }}>{row.item}</td>
                    <td>
                      <span className="badge">{row.category}</span>
                    </td>
                    <td className="muted-copy" style={{ fontSize: "0.875rem" }}>
                      {row.deliverables}
                    </td>
                    <td className="tabular-nums" style={{ fontWeight: 700, color: "var(--color-primary)" }}>
                      {row.fee}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Installment and scholarship policies">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="FINANCIAL FLEXIBILITY"
            title="Installment Schedules &amp; Scholarship Support"
            subtitle="Structured installment tranches and merit-based fee waivers ensure disciplined aspirants can start preparation without delay."
          />

          <div className="grid-2">
            <article className="card">
              <span className="badge badge-accent">Installment Facility</span>
              <h3 style={{ fontSize: "1.2rem" }}>2-Stage &amp; 3-Stage Installment Plans</h3>
              <ul
                className="stack-sm"
                style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.9375rem" }}
              >
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckIcon size={16} style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }} />
                  <span className="muted-copy">
                    Available on GSFC Offline (₹1,57,000), AFC (₹2,24,000), KOL Online, and Prayas
                    MPPSC (₹1,25,000 Offline).
                  </span>
                </li>
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckIcon size={16} style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }} />
                  <span className="muted-copy">
                    Split tuition across 2 or 3 scheduled monthly tranches with zero hidden
                    administrative surcharge from KSG.
                  </span>
                </li>
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckIcon size={16} style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }} />
                  <span className="muted-copy">
                    Official GST receipt issued for every installment tranche upon WhatsApp UTR
                    verification on 9654376543.
                  </span>
                </li>
              </ul>
            </article>

            <article className="card">
              <span className="badge badge-accent">Scholarship &amp; Concessions</span>
              <h3 style={{ fontSize: "1.2rem" }}>KSG Scholarship Test &amp; Merit Waivers</h3>
              <ul
                className="stack-sm"
                style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.9375rem" }}
              >
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckIcon size={16} style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }} />
                  <span className="muted-copy">
                    Up to 30% tuition scholarship on GS Foundation and AFC batches through the KSG
                    Scholarship Aptitude Test.
                  </span>
                </li>
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckIcon size={16} style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }} />
                  <span className="muted-copy">
                    Early-bird batch concessions and alumni upgrades for returning PTS, MTS, and
                    AWSDP+ aspirants.
                  </span>
                </li>
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <CheckIcon size={16} style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }} />
                  <span className="muted-copy">
                    Verify your scholarship slab with our admissions desk before initiating payment
                    at <Link href="/contact">Contact &amp; Counseling</Link>.
                  </span>
                </li>
              </ul>
            </article>
          </div>

          <div className="card" style={{ background: "var(--color-primary)", color: "var(--color-on-primary)", borderColor: "var(--color-primary)", padding: 32 }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 20,
              }}
            >
              <div className="stack-sm" style={{ flex: "1.4 1 280px", minWidth: 0 }}>
                <span className="mono-meta" style={{ color: "var(--color-primary-inverse)" }}>
                  READY TO CONFIRM YOUR SEAT?
                </span>
                <h2 style={{ color: "var(--color-on-primary)" }}>
                  Pay Online via Razorpay or Follow NEFT/RTGS Instructions
                </h2>
                <p style={{ color: "var(--color-primary-inverse)", maxWidth: "60ch" }}>
                  Review the zero-error payment checklist, pay via KSG&apos;s official fee portal,
                  or submit an admission enquiry for installment approval.
                </p>
              </div>
              <div className="row-wrap">
                <Link href="/admissions/pay-fees" className="btn btn-accent">
                  Go to Pay Fees
                </Link>
                <Link href="/admissions" className="btn btn-secondary">
                  Admissions &amp; Enquiry Form
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Fee structure frequently asked questions">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="FEE CLARIFICATIONS"
            title="Questions on GST, Installments &amp; Scholarships"
          />
          <AccordionGroup items={FEE_FAQS} />
        </div>
      </section>
    </>
  );
}
