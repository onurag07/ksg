import type { Metadata } from "next";
import Link from "next/link";
import { CentersDirectoryClient } from "@/components/ksg/CentersHubFilterClient";
import { ArrowRightIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { SEED_CENTERS } from "@/lib/data/seed/centers";

export const metadata: Metadata = {
  title: "KSG India Campuses & Learning Centers",
  description:
    "Explore KSG India UPSC Civil Services classrooms and counseling desks across Delhi NCR (Old Rajendra Nagar & Mukherjee Nagar), Bhopal, Indore, Jaipur, Patna, Bengaluru, and Kolkata.",
};

export default function CentersPage() {
  const delhiCenters = SEED_CENTERS.filter((center) => center.region === "Delhi NCR");
  const flagshipOrn = delhiCenters.find((center) => center.id === "delhi-orn");
  const mukherjee = delhiCenters.find((center) => center.id === "delhi-mukherjee");

  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Centers" }]} />
            <p className="eyebrow">PAN-INDIA CLASSROOMS &amp; COUNSELING DESKS</p>
            <h1>KSG India Campuses &amp; Learning Centers</h1>
            <p className="muted-copy" style={{ fontSize: "1.0625rem", maxWidth: "66ch" }}>
              Attend offline GS Foundation, Advance Foundation (AFC), AWSDP+, and Personalized
              Mentorship (PMP) cohorts at our flagship Delhi NCR hubs and regional learning centers
              with unified academic standards.
            </p>
            <div className="row-wrap" style={{ paddingTop: 4 }}>
              <ButtonLink href="/contact" variant="primary">
                Book Campus Counseling
              </ButtonLink>
              <ButtonLink href="/admissions" variant="secondary">
                Admissions &amp; Fee Structure
              </ButtonLink>
            </div>
          </div>

          <div className="grid-2">
            {flagshipOrn && (
              <article
                className="card"
                style={{
                  borderColor: "var(--color-primary)",
                  background: "var(--color-surface-low)",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <div className="stack-sm">
                  <div className="row-wrap" style={{ justifyContent: "space-between", gap: 8 }}>
                    <span className="badge badge-accent">Delhi NCR Flagship</span>
                    <span className="mono-meta tabular-nums">Next Batch: {flagshipOrn.upcomingBatchDate}</span>
                  </div>
                  <h2 style={{ fontSize: "1.45rem" }}>Old Rajendra Nagar Campus (ORN)</h2>
                  <p className="muted-copy">{flagshipOrn.address}</p>
                  <div className="row-wrap" style={{ gap: 16, paddingTop: 4 }}>
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <span className="mono-meta">COUNSELING HELPLINE</span>
                      <strong className="tabular-nums" style={{ color: "var(--color-primary)" }}>
                        {flagshipOrn.phone}
                      </strong>
                    </div>
                    {flagshipOrn.landline && (
                      <div className="stack-sm" style={{ gap: 2 }}>
                        <span className="mono-meta">LANDLINE</span>
                        <strong className="tabular-nums">{flagshipOrn.landline}</strong>
                      </div>
                    )}
                    {flagshipOrn.whatsapp && (
                      <div className="stack-sm" style={{ gap: 2 }}>
                        <span className="mono-meta">WHATSAPP</span>
                        <strong className="tabular-nums">{flagshipOrn.whatsapp}</strong>
                      </div>
                    )}
                  </div>
                </div>

                <div className="row-wrap" style={{ justifyContent: "space-between" }}>
                  <Link href="/centers/delhi-rajendra-nagar" className="btn btn-primary">
                    <span>Old Rajendra Nagar Details</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                  <Link href="/contact" className="btn btn-secondary">
                    Visit Counseling Desk
                  </Link>
                </div>
              </article>
            )}

            {mukherjee && (
              <article
                className="card"
                style={{
                  background: "var(--color-surface-low)",
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
                <div className="stack-sm">
                  <div className="row-wrap" style={{ justifyContent: "space-between", gap: 8 }}>
                    <span className="badge badge-accent">Delhi NCR Flagship</span>
                    <span className="mono-meta tabular-nums">Next Batch: {mukherjee.upcomingBatchDate}</span>
                  </div>
                  <h2 style={{ fontSize: "1.45rem" }}>{mukherjee.branchName}</h2>
                  <p className="muted-copy">{mukherjee.address}</p>
                  <div className="row-wrap" style={{ gap: 16, paddingTop: 4 }}>
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <span className="mono-meta">COUNSELING HELPLINE</span>
                      <strong className="tabular-nums" style={{ color: "var(--color-primary)" }}>
                        {mukherjee.phone}
                      </strong>
                    </div>
                    {mukherjee.altPhone && (
                      <div className="stack-sm" style={{ gap: 2 }}>
                        <span className="mono-meta">ALT PHONE</span>
                        <strong className="tabular-nums">{mukherjee.altPhone}</strong>
                      </div>
                    )}
                    {mukherjee.landline && (
                      <div className="stack-sm" style={{ gap: 2 }}>
                        <span className="mono-meta">LANDLINE</span>
                        <strong className="tabular-nums">{mukherjee.landline}</strong>
                      </div>
                    )}
                  </div>
                </div>

                <div className="row-wrap" style={{ justifyContent: "space-between" }}>
                  <Link href={`/centers/${mukherjee.id}`} className="btn btn-primary">
                    <span>Mukherjee Nagar Details</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                  <Link href="/courses" className="btn btn-secondary">
                    Compare Batches
                  </Link>
                </div>
              </article>
            )}
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Interactive KSG India centers directory">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="ALL LEARNING CENTERS"
            title="Find Your Nearest KSG Classroom & Batch Desk"
            subtitle="Switch across Delhi NCR, North & Central, and East & South regions or filter by English and Hindi medium availability."
          />

          <CentersDirectoryClient centers={SEED_CENTERS} />
        </div>
      </section>
    </>
  );
}
