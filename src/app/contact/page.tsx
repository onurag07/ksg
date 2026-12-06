import type { Metadata } from "next";
import Link from "next/link";
import { EnquiryForm } from "@/components/ui/EnquiryForm";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { SEED_CENTERS, type SeedCenter } from "@/lib/data/seed/centers";
import { SEED_PROGRAMS } from "@/lib/data/seed/programs";

export const metadata: Metadata = {
  title: "Contact KSG India & Book Free Counseling",
  description:
    "Contact Khan Study Group (KSG India) Central Helpline 9654376543, book free 1-on-1 UPSC counseling, and reach our centers in Old Rajendra Nagar (Delhi Central), Mukherjee Nagar (Delhi North), Bhopal, Indore, Jaipur, Patna, Bengaluru, and Kolkata.",
  alternates: {
    canonical: "/contact",
  },
  openGraph: {
    title: "Contact KSG India & Book Free Counseling",
    description:
      "Speak with a KSG India UPSC mentor or visit our campuses across Delhi NCR, Bhopal, Indore, Jaipur, Patna, Bengaluru, and Kolkata.",
    url: "/contact",
    type: "website",
  },
};

function getCenterDisplayTitle(center: SeedCenter): string {
  if (center.id === "delhi-orn") {
    return "Old Rajendra Nagar (Delhi Central)";
  }
  if (center.id === "delhi-mukherjee") {
    return "Delhi North (Mukherjee Nagar)";
  }
  return `${center.city} — ${center.branchName}`;
}

export default function ContactPage() {
  const courseOptions = SEED_PROGRAMS.map((program) => ({
    slug: program.slug,
    title: `${program.code} — ${program.title}`,
  }));

  const centerOptions = [
    ...SEED_CENTERS.map((center) => ({
      id: center.id,
      label: getCenterDisplayTitle(center),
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
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Contact" }]} />
            <SectionHeader
              as="h1"
              eyebrow="COUNSELING & CAMPUS HELPDESK"
              title="Contact KSG India & Book Free Counseling"
              subtitle="Reach KSG India’s Central Helpline or connect directly with our academic counseling desks in Old Rajendra Nagar (Delhi Central), Delhi North (Mukherjee Nagar), Bhopal, Indore, Jaipur, Patna, Bengaluru, and Kolkata."
            />
          </div>

          <div
            className="card"
            style={{
              background: "var(--color-primary)",
              color: "var(--color-on-primary)",
              borderColor: "var(--color-primary)",
              padding: 28,
            }}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 24,
              }}
            >
              <div className="stack-sm" style={{ flex: "1.4 1 280px", minWidth: 0 }}>
                <span className="mono-meta" style={{ color: "var(--color-primary-inverse)" }}>
                  CENTRAL ADMISSIONS &amp; COUNSELING HELPLINE
                </span>
                <div className="row-wrap" style={{ gap: 16 }}>
                  <a
                    href="tel:+919654376543"
                    className="display-serif tabular-nums"
                    style={{
                      fontSize: "2rem",
                      fontWeight: 700,
                      color: "var(--color-on-primary)",
                      textDecoration: "none",
                    }}
                  >
                    9654376543
                  </a>
                  <span className="badge badge-accent">Call &amp; WhatsApp · Mon–Sat</span>
                </div>
                <p style={{ color: "var(--color-primary-inverse)", maxWidth: "62ch" }}>
                  Speak directly with an academic advisor for batch schedules, scholarship test
                  dates, fee installment support, and receipt verification.
                </p>
              </div>

              <div className="row-wrap">
                <a href="#book-counseling" className="btn btn-accent">
                  <span>Book Free Counseling</span>
                  <ArrowRightIcon size={16} />
                </a>
                <Link href="/admissions/fee-structure" className="btn btn-secondary">
                  Fee Structure
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="KSG India branch directory">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="PAN-INDIA CAMPUSES"
            title="All KSG India Learning Centers & Counseling Hours"
            subtitle="Visit any regional campus for in-person UPSC strategy guidance, demo class scheduling, and admission support."
          />

          <div className="grid-2">
            {SEED_CENTERS.map((center) => {
              const displayTitle = getCenterDisplayTitle(center);
              const detailHref =
                center.id === "delhi-orn"
                  ? "/centers/delhi-rajendra-nagar"
                  : `/centers/${center.id}`;

              return (
                <article
                  key={center.id}
                  className="card"
                  style={{
                    justifyContent: "space-between",
                    borderColor: center.isFlagship ? "var(--color-primary)" : undefined,
                  }}
                >
                  <div className="stack-sm">
                    <div className="row-wrap" style={{ justifyContent: "space-between", gap: 8 }}>
                      <span className={center.isFlagship ? "badge badge-accent" : "badge"}>
                        {center.isFlagship ? `Flagship · ${center.region}` : center.region}
                      </span>
                      <span className="mono-meta tabular-nums">
                        Next Batch: {center.upcomingBatchDate}
                      </span>
                    </div>

                    <h3 style={{ fontSize: "1.25rem" }}>{displayTitle}</h3>
                    <p className="muted-copy" style={{ fontSize: "0.9rem" }}>
                      {center.address}
                    </p>

                    <div
                      className="grid-2"
                      style={{
                        gap: 12,
                        paddingTop: 8,
                        borderTop: "1px solid var(--color-outline-variant)",
                      }}
                    >
                      <div className="stack-sm" style={{ gap: 2 }}>
                        <span className="mono-meta">PHONE / COUNSELING</span>
                        <a
                          href={`tel:+91${center.phone}`}
                          className="tabular-nums"
                          style={{ fontWeight: 700 }}
                        >
                          {center.phone}
                        </a>
                        {center.altPhone && (
                          <span className="mono-meta tabular-nums">Alt: {center.altPhone}</span>
                        )}
                        {center.landline && (
                          <span className="mono-meta tabular-nums">Landline: {center.landline}</span>
                        )}
                        {center.whatsapp && (
                          <span className="mono-meta tabular-nums">
                            WhatsApp: {center.whatsapp}
                          </span>
                        )}
                      </div>

                      <div className="stack-sm" style={{ gap: 2 }}>
                        <span className="mono-meta">COUNSELING HOURS</span>
                        <span style={{ fontSize: "0.875rem", fontWeight: 600 }}>
                          {center.counselingHours}
                        </span>
                        <span className="mono-meta">Campus: {center.timings}</span>
                      </div>
                    </div>

                    <p className="muted-copy" style={{ fontSize: "0.85rem" }}>
                      <strong>Programs:</strong> {center.programsOffered.join(" · ")}
                    </p>
                  </div>

                  <div className="row-wrap" style={{ justifyContent: "space-between", paddingTop: 4 }}>
                    <Link href={detailHref} className="btn btn-secondary">
                      <span>Campus Details</span>
                      <ArrowRightIcon size={16} />
                    </Link>
                    <a href="#book-counseling" className="btn btn-primary">
                      Request Callback
                    </a>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section id="book-counseling" className="section" aria-label="Book Free Counseling form">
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
                eyebrow="1-ON-1 UPSC GUIDANCE"
                title="Book Free Counseling"
                subtitle="Schedule a free 1-on-1 counseling session with a KSG India academic mentor to plan your Prelims, Mains, Optional subject, and GS Foundation timeline."
              />

              <div className="card" style={{ background: "var(--color-surface-low)" }}>
                <h3 style={{ fontSize: "1.05rem" }}>Direct Support &amp; Quick Links</h3>
                <p className="muted-copy" style={{ fontSize: "0.9rem" }}>
                  Central Helpline &amp; WhatsApp:{" "}
                  <a href="tel:+919654376543" className="tabular-nums" style={{ fontWeight: 700 }}>
                    9654376543
                  </a>
                </p>
                <div className="row-wrap" style={{ paddingTop: 4 }}>
                  <ButtonLink href="/admissions" variant="secondary">
                    Admissions &amp; Batch Dates
                  </ButtonLink>
                  <ButtonLink href="/admissions/pay-fees" variant="secondary">
                    Pay Fees Online
                  </ButtonLink>
                </div>
              </div>
            </div>

            <div style={{ flex: "1.4 1 360px", minWidth: 0 }}>
              <EnquiryForm
                endpoint="/api/counseling"
                mode="counseling"
                courseOptions={courseOptions}
                centerOptions={centerOptions}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
