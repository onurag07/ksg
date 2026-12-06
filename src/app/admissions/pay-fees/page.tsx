import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { PORTAL_LINKS } from "@/lib/data/seed/programs";

export const metadata: Metadata = {
  title: "Pay Fees Online & NEFT/RTGS Instructions",
  description:
    "Pay KSG India UPSC coaching fees safely via the official Online Fee Portal (Razorpay Checkout) or NEFT / RTGS / IMPS bank transfer with WhatsApp receipt confirmation on 9654376543.",
  alternates: {
    canonical: "/admissions/pay-fees",
  },
  openGraph: {
    title: "Pay Fees Online & NEFT/RTGS Instructions | KSG India",
    description:
      "Official KSG India Razorpay fee checkout link, NEFT/RTGS transfer checklist, WhatsApp receipt verification, and installment guidelines.",
    url: "/admissions/pay-fees",
    type: "website",
  },
};

const RAZORPAY_PORTAL_URL = "https://www.ksgindia.com/fee";

const NEFT_CHECKLIST = [
  "Confirm your exact payable amount (full fee or Stage-1 installment + applicable GST) against the 2025–26 Fee Structure.",
  "Request the verified campus-specific KSG bank beneficiary account details (Account Name, Account Number, IFSC) directly from your branch counselor or helpline 9654376543 so GST invoicing maps to the right campus.",
  "Initiate NEFT, RTGS, or IMPS from your bank portal and add your Full Name + Course Code (e.g., GSFC / AFC / KOL) in the transfer remarks.",
  "Capture the UTR / Transaction Reference Number and bank payment screenshot immediately upon transfer completion.",
  "Share the payment receipt and your enrolled email/mobile on WhatsApp 9654376543 or upload it to your counselor for manual receipt verification and seat activation.",
] as const;

const INSTALLMENT_TERMS = [
  {
    stage: "Stage 1 · Seat Confirmation",
    timing: "At Admission",
    requirement: "Registration tranche paid via Razorpay Checkout or NEFT/RTGS/IMPS + ID verification.",
    activation: "Batch seat locked & ksglive.com credentials issued within 24 working hours.",
  },
  {
    stage: "Stage 2 · Second Tranche",
    timing: "Day 30 from Orientation",
    requirement: "Paid via Online Fee Portal or campus NEFT desk with prior receipt reference.",
    activation: "Uninterrupted access to AWSDP+ evaluations, PTS/MTS & study modules.",
  },
  {
    stage: "Stage 3 · Final Balance",
    timing: "Day 60 from Orientation",
    requirement: "Available on 3-stage EMI plans for GSFC, AFC & Prayas MPPSC cohorts.",
    activation: "Consolidated GST invoice finalized and full-year mentorship schedule confirmed.",
  },
] as const;

export default function PayFeesPage() {
  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Admissions", href: "/admissions" },
                { label: "Pay Fees" },
              ]}
            />
            <SectionHeader
              as="h1"
              eyebrow="OFFICIAL FEE PAYMENT CHANNELS"
              title="Pay Fees Online & NEFT/RTGS Instructions"
              subtitle="Use KSG India’s official Online Fee Portal (Razorpay Checkout) or complete a verified NEFT / RTGS / IMPS bank transfer. Receipt confirmation and batch onboarding are verified directly by your KSG Admissions Counselor."
            />
            <div className="row-wrap" style={{ paddingTop: 4 }}>
              <a
                href={RAZORPAY_PORTAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary"
              >
                <span>Open Official Fee Portal (Razorpay)</span>
                <ArrowRightIcon size={16} />
              </a>
              <ButtonLink href="/admissions/fee-structure" variant="secondary">
                Check Fee Structure First
              </ButtonLink>
              <ButtonLink href="/contact" variant="accent">
                Talk to Counseling Desk
              </ButtonLink>
            </div>
          </div>

          <div className="status-banner">
            <strong>Security &amp; Verification Notice:</strong> This page provides verified
            official payment instructions without storing card credentials or live server payment
            ledger state. Every online or bank transaction is confirmed via official receipt upload
            and counselor verification on WhatsApp{" "}
            <a href="https://wa.me/919654376543" target="_blank" rel="noopener noreferrer" className="tabular-nums" style={{ fontWeight: 700 }}>
              9654376543
            </a>
            .
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Official fee payment methods">
        <div className="container stack-lg">
          <div className="grid-2">
            <article className="card" style={{ borderColor: "var(--color-primary)", justifyContent: "space-between" }}>
              <div className="stack-md">
                <span className="badge badge-accent">Method 01 · Instant Digital Checkout</span>
                <h2 style={{ fontSize: "1.45rem" }}>Online Fee Portal (Razorpay Checkout)</h2>
                <p className="muted-copy">
                  Pay program fees, test series enrollments, or installment tranches directly on KSG
                  India&apos;s hosted Razorpay payment gateway supporting UPI, NetBanking, Debit
                  Cards, and Credit Cards.
                </p>
                <ul
                  className="stack-sm"
                  style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.9375rem" }}
                >
                  <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <CheckIcon size={16} style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }} />
                    <span className="muted-copy">
                      Verify your course fee on{" "}
                      <Link href={PORTAL_LINKS.feeStructure}>/admissions/fee-structure</Link> before
                      entering the checkout amount.
                    </span>
                  </li>
                  <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <CheckIcon size={16} style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }} />
                    <span className="muted-copy">
                      Save the Razorpay Payment ID and auto-generated receipt PDF immediately after
                      checkout.
                    </span>
                  </li>
                  <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <CheckIcon size={16} style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }} />
                    <span className="muted-copy">
                      Forward the receipt screenshot to WhatsApp{" "}
                      <span className="tabular-nums" style={{ fontWeight: 600 }}>9654376543</span>{" "}
                      for instant batch mapping on{" "}
                      <a href={PORTAL_LINKS.studentPortal2024} target="_blank" rel="noopener noreferrer">
                        ksglive.com
                      </a>
                      .
                    </span>
                  </li>
                </ul>
              </div>

              <div className="row-wrap" style={{ paddingTop: 8 }}>
                <a
                  href={RAZORPAY_PORTAL_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary"
                >
                  <span>Proceed to Razorpay Fee Portal</span>
                  <ArrowRightIcon size={16} />
                </a>
              </div>
            </article>

            <article className="card" style={{ justifyContent: "space-between" }}>
              <div className="stack-md">
                <span className="badge">Method 02 · Direct Bank Transfer</span>
                <h2 style={{ fontSize: "1.45rem" }}>NEFT / RTGS / IMPS Transfer Checklist</h2>
                <p className="muted-copy">
                  Prefer direct bank transfer for Foundation or Optional enrollments? Follow this
                  5-step NEFT/RTGS checklist to prevent campus-code mismatches:
                </p>
                <ol
                  className="stack-sm"
                  style={{ margin: 0, paddingLeft: 20, fontSize: "0.9375rem", color: "var(--color-ink-muted)" }}
                >
                  {NEFT_CHECKLIST.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="row-wrap" style={{ paddingTop: 8 }}>
                <a
                  href="https://wa.me/919654376543"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-accent"
                >
                  <span>Verify Receipt on WhatsApp 9654376543</span>
                  <ArrowRightIcon size={16} />
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section" aria-label="Installment terms and verification policy">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="INSTALLMENT TERMS &amp; VERIFICATION"
            title="Installment Schedule &amp; Receipt Confirmation Policy"
            subtitle="All installment tranches and bank transfer verifications are processed Monday through Saturday (09:30 AM – 06:30 PM) with official GST tax invoices."
          />

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">Installment Stage</th>
                  <th scope="col">Due Window</th>
                  <th scope="col">Verification Requirement</th>
                  <th scope="col">Student Portal Activation</th>
                </tr>
              </thead>
              <tbody>
                {INSTALLMENT_TERMS.map((term) => (
                  <tr key={term.stage}>
                    <td style={{ fontWeight: 600 }}>{term.stage}</td>
                    <td className="tabular-nums">{term.timing}</td>
                    <td className="muted-copy" style={{ fontSize: "0.875rem" }}>
                      {term.requirement}
                    </td>
                    <td className="muted-copy" style={{ fontSize: "0.875rem" }}>
                      {term.activation}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="card" style={{ background: "var(--color-surface-low)" }}>
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 16,
              }}
            >
              <div className="stack-sm" style={{ flex: "1.4 1 280px", minWidth: 0 }}>
                <h3 style={{ fontSize: "1.15rem" }}>Need Installment Approval or Campus Bank Details?</h3>
                <p className="muted-copy">
                  Speak with an academic counselor before initiating NEFT/RTGS or Razorpay payment
                  so your scholarship waiver or installment schedule is pre-linked.
                </p>
              </div>
              <div className="row-wrap">
                <ButtonLink href="/contact" variant="primary">
                  Contact &amp; Book Counseling
                </ButtonLink>
                <ButtonLink href="/admissions" variant="secondary">
                  Submit Admission Enquiry
                </ButtonLink>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
