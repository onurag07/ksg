import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/seo/JsonLd";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { SEED_CENTERS, type SeedCenter } from "@/lib/data/seed/centers";
import { buildBranchSchema, buildBreadcrumbSchema } from "@/lib/seo/schema";

export const dynamicParams = false;

function resolveCenterById(id: string): SeedCenter | undefined {
  return SEED_CENTERS.find(
    (center) => center.id === id || center.aliases?.includes(id),
  );
}

export async function generateStaticParams() {
  const ids = new Set<string>();
  for (const center of SEED_CENTERS) {
    ids.add(center.id);
    for (const alias of center.aliases ?? []) {
      ids.add(alias);
    }
  }
  ids.add("delhi-rajendra-nagar");
  return Array.from(ids).map((id) => ({ id }));
}

function getCenterDisplayName(center: SeedCenter): string {
  return center.id === "delhi-orn"
    ? "Old Rajendra Nagar Flagship (ORN)"
    : center.branchName;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const center = resolveCenterById(id);
  if (!center) {
    return { title: "Campus Not Found" };
  }

  const displayName = getCenterDisplayName(center);
  const title = `KSG ${center.city} — ${displayName}`;
  const description = `KSG India ${center.city} (${center.branchName}) UPSC coaching campus at ${center.address}. Upcoming batch: ${center.upcomingBatchDate}. Call ${center.phone}.`;
  const canonicalPath = `/centers/${id}`;

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title: `${title} | KSG India`,
      description,
      url: canonicalPath,
      type: "website",
    },
  };
}

export default async function CenterDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const center = resolveCenterById(id);
  if (!center) {
    notFound();
  }

  const branchTitle = `KSG ${center.city} — ${getCenterDisplayName(center)}`;
  const siblingCenters = SEED_CENTERS.filter((item) => item.id !== center.id).slice(0, 4);

  return (
    <>
      <JsonLd
        data={[
          buildBranchSchema({
            ...center,
            name: branchTitle,
          }),
          buildBreadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Centers", path: "/centers" },
            { name: branchTitle, path: `/centers/${id}` },
          ]),
        ]}
      />
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Centers", href: "/centers" },
                { label: `${center.city} · ${center.branchName}` },
              ]}
            />

            <div className="row-wrap" style={{ gap: 8 }}>
              <span className="badge">{center.region}</span>
              {center.isFlagship && <span className="badge badge-accent">Flagship Campus</span>}
              <span className="badge tabular-nums">Next Batch: {center.upcomingBatchDate}</span>
            </div>

            <h1>
              KSG {center.city} — {center.branchName}
            </h1>
            <p className="muted-copy" style={{ fontSize: "1.0625rem", maxWidth: "66ch" }}>
              {center.address}
            </p>

            <div className="row-wrap" style={{ paddingTop: 4 }}>
              <ButtonLink href="/contact" variant="primary">
                Book Free Counseling at {center.city}
              </ButtonLink>
              <ButtonLink href="/admissions" variant="secondary">
                Admissions &amp; Fee Structure
              </ButtonLink>
            </div>
          </div>

          <div className="grid-2">
            <article className="card" style={{ gap: 16 }}>
              <span className="eyebrow">CAMPUS CONTACT &amp; TIMINGS</span>
              <h2 style={{ fontSize: "1.35rem" }}>Address, Helplines &amp; Counseling Desk</h2>

              <div className="stack-sm">
                <div>
                  <span className="mono-meta">CAMPUS ADDRESS</span>
                  <p style={{ fontWeight: 500, marginTop: 4 }}>{center.address}</p>
                </div>

                <div
                  className="grid-2"
                  style={{
                    gap: 12,
                    padding: 14,
                    borderRadius: "var(--radius)",
                    background: "var(--color-surface-low)",
                  }}
                >
                  <div className="stack-sm" style={{ gap: 2 }}>
                    <span className="mono-meta">PRIMARY HELPLINE</span>
                    <strong
                      className="tabular-nums"
                      style={{ fontSize: "1.1rem", color: "var(--color-primary)" }}
                    >
                      {center.phone}
                    </strong>
                    {center.altPhone && (
                      <span className="mono-meta tabular-nums">Alt: {center.altPhone}</span>
                    )}
                  </div>

                  {(center.landline || center.whatsapp) && (
                    <div className="stack-sm" style={{ gap: 2 }}>
                      <span className="mono-meta">DESK &amp; WHATSAPP</span>
                      {center.landline && (
                        <strong className="tabular-nums" style={{ fontSize: "0.95rem" }}>
                          Landline: {center.landline}
                        </strong>
                      )}
                      {center.whatsapp && (
                        <span className="mono-meta tabular-nums">
                          WhatsApp: {center.whatsapp}
                        </span>
                      )}
                    </div>
                  )}
                </div>

                <div className="stack-sm" style={{ gap: 6, paddingTop: 4 }}>
                  <p style={{ fontSize: "0.9375rem" }}>
                    <strong>Campus Hours:</strong> {center.timings}
                  </p>
                  <p style={{ fontSize: "0.9375rem" }}>
                    <strong>Counseling Hours:</strong> {center.counselingHours}
                  </p>
                </div>
              </div>
            </article>

            <article className="card" style={{ gap: 16 }}>
              <span className="eyebrow">BATCHES, MEDIUM &amp; FEES</span>
              <h2 style={{ fontSize: "1.35rem" }}>Academic Schedule &amp; Installment Notes</h2>

              <div
                className="grid-2"
                style={{
                  gap: 12,
                  padding: 14,
                  borderRadius: "var(--radius)",
                  background: "var(--color-surface-low)",
                }}
              >
                <div className="stack-sm" style={{ gap: 2 }}>
                  <span className="mono-meta">UPCOMING BATCH DATE</span>
                  <strong
                    className="tabular-nums"
                    style={{ fontSize: "1.05rem", color: "var(--color-primary)" }}
                  >
                    {center.upcomingBatchDate}
                  </strong>
                </div>

                <div className="stack-sm" style={{ gap: 2 }}>
                  <span className="mono-meta">STUDY MEDIUM</span>
                  <strong style={{ fontSize: "0.95rem" }}>{center.medium}</strong>
                </div>
              </div>

              <div className="stack-sm" style={{ gap: 6 }}>
                <span className="mono-meta">FEE &amp; INSTALLMENT NOTES</span>
                <p className="muted-copy">{center.feeNotes}</p>
              </div>

              <div className="stack-sm" style={{ gap: 8 }}>
                <span className="mono-meta">PROGRAMS OFFERED AT THIS CAMPUS</span>
                <ul
                  className="stack-sm"
                  style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.9375rem" }}
                >
                  {center.programsOffered.map((program) => (
                    <li
                      key={program}
                      style={{ display: "flex", alignItems: "flex-start", gap: 8 }}
                    >
                      <CheckIcon
                        size={16}
                        style={{ color: "var(--color-primary)", marginTop: 3, flexShrink: 0 }}
                      />
                      <span>{program}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="Next steps for campus admission">
        <div className="container stack-lg">
          <div
            className="card"
            style={{
              background: "var(--color-primary)",
              color: "var(--color-on-primary)",
              borderColor: "var(--color-primary)",
              padding: 32,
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
              <div className="stack-sm" style={{ flex: "1.5 1 300px", minWidth: 0 }}>
                <span
                  className="mono-meta"
                  style={{
                    color: "var(--color-primary-inverse)",
                    fontWeight: 600,
                    letterSpacing: "0.08em",
                    textTransform: "uppercase",
                  }}
                >
                  ENROLLMENT &amp; COUNSELING · {center.city.toUpperCase()}
                </span>
                <h2 style={{ color: "var(--color-on-primary)" }}>
                  Reserve Your Seat for {center.upcomingBatchDate}
                </h2>
                <p style={{ color: "var(--color-primary-inverse)", maxWidth: "60ch" }}>
                  Schedule an in-person campus visit or phone counseling with our {center.branchName}{" "}
                  academic desk, or review scholarship and EMI eligibility.
                </p>
              </div>

              <div className="row-wrap">
                <Link href="/contact" className="btn btn-accent">
                  <span>Book Campus Counseling</span>
                  <ArrowRightIcon size={16} />
                </Link>
                <Link href="/admissions" className="btn btn-secondary">
                  <span>View Admissions &amp; Fees</span>
                </Link>
              </div>
            </div>
          </div>

          <SectionHeader
            eyebrow="OTHER KSG CAMPUSES"
            title="Explore Additional KSG Learning Centers"
            subtitle="Compare batch timelines and regional centers across India."
          />

          <div className="grid-2">
            {siblingCenters.map((sibling) => (
              <article
                key={sibling.id}
                className="card card-interactive"
                style={{ justifyContent: "space-between", gap: 12 }}
              >
                <div className="stack-sm">
                  <div className="row-wrap" style={{ justifyContent: "space-between", gap: 8 }}>
                    <span className="badge">{sibling.region}</span>
                    <span className="mono-meta tabular-nums">{sibling.phone}</span>
                  </div>
                  <h3 style={{ fontSize: "1.15rem" }}>
                    {sibling.city} · {sibling.branchName}
                  </h3>
                  <p className="muted-copy" style={{ fontSize: "0.875rem" }}>
                    {sibling.address}
                  </p>
                </div>

                <div>
                  <Link href={`/centers/${sibling.id}`} className="btn btn-secondary">
                    <span>View {sibling.city} Campus</span>
                    <ArrowRightIcon size={16} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
