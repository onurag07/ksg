import type { Metadata } from "next";
import Link from "next/link";
import { AccordionGroup, type AccordionItemData } from "@/components/ui/AccordionGroup";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { SEED_CENTERS } from "@/lib/data/seed/centers";
import { PORTAL_LINKS, SEED_PROGRAMS } from "@/lib/data/seed/programs";

export const metadata: Metadata = {
  title: "Admissions & Enrollment — UPSC Programs 2025–27",
  description:
    "Enroll in KSG India UPSC CSE programs including GS Foundation (GSFC), Advance Foundation (AFC), KSG Online Learning (KOL), PMP Mentorship, and AWSDP+. View batch dates, fee structure, and admission steps.",
  alternates: {
    canonical: "/admissions",
  },
  openGraph: {
    title: "Admissions & Enrollment | KSG India",
    description:
      "4-step admission workflow, upcoming batch intake table, direct fee structure and payment links, and online admission enquiry for KSG India.",
    url: "/admissions",
    type: "website",
  },
};

const ADMISSION_STEPS = [
  {
    step: "Step 01",
    title: "Academic Counseling & Track Selection",
    body: "Consult a KSG counselor in person at any campus or on helpline 9654376543 to match your attempt year, medium (English or हिन्दी), and format (Offline Classroom, KOL Live Online, or Hybrid) across GSFC, AFC, PMP, or NEEV.",
  },
  {
    step: "Step 02",
    title: "Admission Enquiry & Seat Reservation",
    body: "Submit the admission enquiry form below with your target UPSC year, preferred center or KOL Online track, and study medium to receive a batch-specific seat reservation and scholarship eligibility check.",
  },
  {
    step: "Step 03",
    title: "Fee Payment & Receipt Verification",
    body: "Complete full or Stage-1 installment fee payment via KSG\u2019s Online Fee Portal (Razorpay Checkout) or NEFT/RTGS/IMPS bank transfer, then share your transaction receipt on WhatsApp 9654376543 for confirmation.",
  },
  {
    step: "Step 04",
    title: "Portal Onboarding & Mentor Allocation",
    body: "Receive your ksglive.com student credentials, bilingual study material kit dispatch or campus pickup slip, and assigned cohort mentor group prior to batch orientation.",
  },
] as const;

const ADMISSION_FAQS: Array<AccordionItemData & { defaultOpen?: boolean }> = [
  {
    id: "adm-eligibility",
    title: "Who is eligible to enroll in KSG GS Foundation (GSFC) vs. Advance Foundation (AFC)?",
    body: "Graduates and final-year college students targeting the upcoming UPSC CSE cycle should enroll in the 9–12 month General Studies Foundation Course (GSFC). First- and second-year undergraduates or early starters looking for a two-year NCERT-to-Mains progression should choose the 24-month Advance Foundation Course (AFC).",
    defaultOpen: true,
  },
  {
    id: "adm-medium",
    title: "Can I enroll in Hindi medium or switch between offline and KOL Online tracks?",
    body: "Yes. KSG conducts parallel English and हिन्दी (Hindi) medium cohorts across GSFC, AFC, NEEV, AWSDP+, and Test Series. Students enrolled in Hybrid or Offline tracks can coordinate temporary KOL Online access through their center academic desk.",
  },
  {
    id: "adm-installments",
    title: "Are fee installments and scholarship waivers available at admission?",
    body: "Yes. GSFC, AFC, and Prayas MPPSC support 2-stage and 3-stage monthly installment schedules. Merit-based concessions up to 30% are awarded through the KSG Scholarship Aptitude Test; confirm eligibility with your counselor before Stage-1 payment.",
  },
  {
    id: "adm-documents",
    title: "What documents are needed to finalize seat confirmation?",
    body: "Keep one government photo ID (Aadhaar/PAN/Passport), two passport-size photographs (for offline campus ID cards), and your Razorpay payment confirmation or NEFT/RTGS UTR receipt handy for WhatsApp verification on 9654376543.",
  },
];

export default function AdmissionsPage() {
  const courseOptions = SEED_PROGRAMS.map((program) => ({
    slug: program.slug,
    title: `${program.code} — ${program.title}`,
  }));

  const centerOptions = [
    ...SEED_CENTERS.map((center) => ({
      id: center.id,
      label:
        center.id === "delhi-orn"
          ? "New Delhi — Old Rajendra Nagar (Flagship)"
          : `${center.city} — ${center.branchName}`,
    })),
    {
      id: "kol-online",
      label: "KSG Online Learning (KOL — Pan-India Live)",
    },
  ];

  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Admissions" }]} />
            <SectionHeader
              as="h1"
              eyebrow="KSG INDIA ADMISSIONS · 2025–2027"
              title="Admissions & Enrollment"
              subtitle="Join Khan Study Group (KSG India) across 8 city campuses and KSG Online Learning (KOL). Review our 4-step admission process, inspect upcoming batch dates, compare fees, and submit your admission request."
            />
            <div className="row-wrap" style={{ paddingTop: 4 }}>
              <ButtonLink href="/admissions/fee-structure" variant="primary">
                View Fee Structure 2025–26
              </ButtonLink>
              <ButtonLink href="/admissions/pay-fees" variant="accent">
                Pay Fees Online / NEFT
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Book Free Counseling
              </ButtonLink>
            </div>
          </div>

          <div className="grid-2">
            <Link
              href="/admissions/fee-structure"
              className="card card-interactive"
              style={{ textDecoration: "none", color: "inherit", background: "var(--color-surface-low)" }}
            >
              <span className="badge badge-accent">2025–26 Fee Schedule</span>
              <h2 style={{ fontSize: "1.35rem" }}>Complete Program &amp; Optional Fee Structure</h2>
              <p className="muted-copy">
                Inspect GSFC (₹1,57,000 Offline / ₹1,00,000 + GST Online Weekend), AFC (₹2,24,000),
                Optionals, Test Series, Prayas MPPSC, installment schedules, and scholarship rules.
              </p>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontWeight: 600,
                  color: "var(--color-primary)",
                }}
              >
                <span>Open /admissions/fee-structure</span>
                <ArrowRightIcon size={16} />
              </span>
            </Link>

            <Link
              href="/admissions/pay-fees"
              className="card card-interactive"
              style={{ textDecoration: "none", color: "inherit", background: "var(--color-surface-low)" }}
            >
              <span className="badge">Online &amp; Bank Transfer</span>
              <h2 style={{ fontSize: "1.35rem" }}>Pay Fees Online or via NEFT / RTGS</h2>
              <p className="muted-copy">
                Access KSG&apos;s official Online Fee Portal (Razorpay Checkout) or follow the verified
                NEFT/RTGS/IMPS checklist and WhatsApp receipt confirmation workflow.
              </p>
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  fontWeight: 600,
                  color: "var(--color-primary)",
                }}
              >
                <span>Open /admissions/pay-fees</span>
                <ArrowRightIcon size={16} />
              </span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="4-Step Admission Process">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="HOW TO ENROLL"
            title="4-Step Admission Process"
            subtitle="From choosing the right cohort to activating your ksglive.com portal and mentor group, KSG admissions follow a transparent four-step workflow."
          />

          <div className="grid-4">
            {ADMISSION_STEPS.map((item) => (
              <article key={item.step} className="card">
                <span className="badge badge-accent">{item.step}</span>
                <h3 style={{ fontSize: "1.1rem" }}>{item.title}</h3>
                <p className="muted-copy" style={{ fontSize: "0.9rem" }}>
                  {item.body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-label="Course and batch intake schedule">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="BATCH INTAKE &amp; PROGRAMS"
            title="Course &amp; Batch Intake Schedule"
            subtitle="Compare upcoming batch dates, delivery formats, durations, and indicative fees across all KSG India classroom and online tracks."
          />

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Program</th>
                  <th scope="col">Format &amp; Medium</th>
                  <th scope="col">Duration</th>
                  <th scope="col">Next Batch</th>
                  <th scope="col">Fee Overview</th>
                  <th scope="col">Campuses / Mode</th>
                </tr>
              </thead>
              <tbody>
                {SEED_PROGRAMS.map((program) => (
                  <tr key={program.slug}>
                    <td>
                      <div className="stack-sm" style={{ gap: 4 }}>
                        <span className="mono-meta">{program.code}</span>
                        <Link href={program.route} style={{ fontWeight: 600 }}>
                          {program.title}
                        </Link>
                      </div>
                    </td>
                    <td>
                      <span style={{ textTransform: "capitalize" }}>{program.format}</span> ·{" "}
                      {program.medium === "bilingual"
                        ? "English & हिन्दी"
                        : program.medium === "en"
                          ? "English"
                          : "हिन्दी"}
                    </td>
                    <td className="tabular-nums">{program.durationLabel}</td>
                    <td className="tabular-nums" style={{ fontWeight: 600 }}>
                      {program.nextBatchDate}
                    </td>
                    <td className="tabular-nums">{program.feeSummary}</td>
                    <td className="muted-copy" style={{ fontSize: "0.85rem" }}>
                      {program.centers.join(", ")}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="row-wrap" style={{ justifyContent: "space-between" }}>
            <p className="mono-meta">
              Student Portal:{" "}
              <a
                href={PORTAL_LINKS.studentPortal2024}
                target="_blank"
                rel="noopener noreferrer"
              >
                ksglive.com
              </a>{" "}
              · Central Admissions Helpline:{" "}
              <a href="tel:+919654376543" className="tabular-nums">
                9654376543
              </a>
            </p>
            <div className="row-wrap">
              <Link href="/admissions/fee-structure" className="btn btn-secondary">
                Detailed Fee Structure
              </Link>
              <Link href="/admissions/pay-fees" className="btn btn-primary">
                Proceed to Pay Fees
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="admission-enquiry" className="section section-alt" aria-label="Admission enquiry form">
        <div className="container stack-lg">
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 24,
              alignItems: "flex-start",
            }}
          >
            <div className="stack-md" style={{ flex: "1 1 300px", minWidth: 0 }}>
              <SectionHeader
                eyebrow="ONLINE ADMISSION ENQUIRY"
                title="Submit Admission Request"
                subtitle="Share your preferred program, campus or KOL Online mode, and target UPSC CSE year. An academic counselor will confirm seat availability and installment options."
              />

              <div className="card">
                <h3 style={{ fontSize: "1.05rem" }}>What Happens After You Submit</h3>
                <ul
                  className="stack-sm"
                  style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.9rem" }}
                >
                  <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <CheckIcon size={16} style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }} />
                    <span className="muted-copy">
                      Instant reference ID generated for your campus or KOL Online desk.
                    </span>
                  </li>
                  <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <CheckIcon size={16} style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }} />
                    <span className="muted-copy">
                      Batch timetable, scholarship waiver check, and installment schedule shared on call/WhatsApp.
                    </span>
                  </li>
                  <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <CheckIcon size={16} style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }} />
                    <span className="muted-copy">
                      Need urgent assistance? Call Central Helpline{" "}
                      <a href="tel:+919654376543" className="tabular-nums" style={{ fontWeight: 600 }}>
                        9654376543
                      </a>
                      .
                    </span>
                  </li>
                </ul>
              </div>
            </div>

            <div style={{ flex: "1.4 1 360px", minWidth: 0 }}>
              <EnquiryForm
                endpoint="/api/admission"
                mode="admission"
                courseOptions={courseOptions}
                centerOptions={centerOptions}
              />
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Admissions frequently asked questions">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="ADMISSIONS FAQ"
            title="Common Questions on Enrollment, Medium &amp; Fee Plans"
            subtitle="Clear, direct answers on joining KSG India classroom batches and KSG Online Learning (KOL)."
          />
          <AccordionGroup items={ADMISSION_FAQS} />
        </div>
      </section>
    </>
  );
}
