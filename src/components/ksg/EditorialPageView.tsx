import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/seo/JsonLd";
import { AccordionGroup } from "@/components/ui/AccordionGroup";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import type { EditorialPageData } from "@/lib/data/seed/footer-pages";
import { buildFaqSchema } from "@/lib/seo/schema";

export interface EditorialBreadcrumbItem {
  label: string;
  href?: string;
}

function isExternalHref(href: string): boolean {
  return href.startsWith("http://") || href.startsWith("https://") || href.startsWith("tel:");
}

function ActionLink({
  href,
  label,
  className,
}: {
  href: string;
  label: string;
  className: string;
}) {
  if (isExternalHref(href)) {
    const isHttp = href.startsWith("http");
    return (
      <a
        href={href}
        target={isHttp ? "_blank" : undefined}
        rel={isHttp ? "noopener noreferrer" : undefined}
        className={className}
      >
        <span>{label}</span>
        <ArrowRightIcon size={16} />
      </a>
    );
  }

  return (
    <Link href={href} className={className}>
      <span>{label}</span>
      <ArrowRightIcon size={16} />
    </Link>
  );
}

export function EditorialPageView({
  data,
  breadcrumbs,
}: {
  data: EditorialPageData;
  breadcrumbs: EditorialBreadcrumbItem[];
}) {
  const hasTable = Boolean(data.table);
  const faqSectionClass = hasTable ? "section" : "section section-alt";
  const ctaSectionClass = hasTable ? "section section-alt" : "section";

  const banner = data.ctaBanner ?? {
    eyebrow: "KSG INDIA ADMISSIONS & GUIDANCE",
    title: `Connect With Our Academic Desk for ${data.title}`,
    subtitle:
      "Speak with a KSG counselor on helpline 9654376543 or submit an enquiry for batch dates and fee details.",
    primaryLabel: data.heroCtaLabel,
    primaryHref: data.heroCtaHref,
    secondaryLabel: "Book Free Counseling",
    secondaryHref: "/contact",
  };

  return (
    <>
      {data.faqs?.length ? <JsonLd data={buildFaqSchema(data.faqs)} /> : null}
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container">
          <Breadcrumbs items={breadcrumbs} />

          <div className="editorial-surface-frame">
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "32px",
                alignItems: "stretch",
              }}
            >
              <div
                className="stack-md"
                style={{ flex: "1.35 1 320px", minWidth: 0, justifyContent: "space-between" }}
              >
                <div className="stack-md">
                  <div className="editorial-kicker-bar">
                    <p className="eyebrow" style={{ margin: 0 }}>
                      {data.eyebrow}
                    </p>
                    <span className="badge badge-accent">{data.badge}</span>
                  </div>

                  <h1 className="hero-title">{data.title}</h1>
                  <p className="muted-copy" style={{ fontSize: "1.0625rem", maxWidth: "62ch" }}>
                    {data.subtitle}
                  </p>
                </div>

                <div className="row-wrap" style={{ paddingTop: 8 }}>
                  {isExternalHref(data.heroCtaHref) ? (
                    <ActionLink
                      href={data.heroCtaHref}
                      label={data.heroCtaLabel}
                      className="btn btn-primary"
                    />
                  ) : (
                    <ButtonLink href={data.heroCtaHref} variant="primary">
                      {data.heroCtaLabel}
                    </ButtonLink>
                  )}

                  {data.secondaryCtaLabel &&
                    data.secondaryCtaHref &&
                    (isExternalHref(data.secondaryCtaHref) ? (
                      <ActionLink
                        href={data.secondaryCtaHref}
                        label={data.secondaryCtaLabel}
                        className="btn btn-secondary"
                      />
                    ) : (
                      <ButtonLink href={data.secondaryCtaHref} variant="secondary">
                        {data.secondaryCtaLabel}
                      </ButtonLink>
                    ))}
                </div>
              </div>

              <aside
                aria-label={`${data.title} overview`}
                className="card editorial-aside-card"
                style={{
                  flex: "1 1 280px",
                  minWidth: 0,
                  justifyContent: "space-between",
                  gap: 16,
                }}
              >
              <div className="stack-md">
                {data.imageSrc &&
                  (data.imageFrame === "portrait" ? (
                    <div className="portrait-frame" style={{ maxWidth: 200 }}>
                      <Image
                        src={data.imageSrc}
                        alt={data.imageAlt ?? data.title}
                        width={200}
                        height={220}
                        sizes="200px"
                        style={{
                          width: "100%",
                          height: "auto",
                          maxHeight: 220,
                          objectFit: "cover",
                          borderRadius: "var(--radius)",
                          display: "block",
                        }}
                        priority
                        unoptimized
                      />
                    </div>
                  ) : (
                    <div className="row-wrap" style={{ alignItems: "center", gap: 16 }}>
                      <Image
                        src={data.imageSrc}
                        alt={data.imageAlt ?? data.title}
                        width={128}
                        height={128}
                        sizes="128px"
                        className="course-detail-thumb"
                        priority
                        unoptimized
                      />
                      <div className="stack-sm" style={{ flex: "1 1 140px", minWidth: 0, gap: 4 }}>
                        {data.asideEyebrow && (
                          <span className="eyebrow">{data.asideEyebrow}</span>
                        )}
                        {data.asideTitle && (
                          <h2 style={{ fontSize: "1.2rem" }}>{data.asideTitle}</h2>
                        )}
                      </div>
                    </div>
                  ))}

                {(!data.imageSrc || data.imageFrame === "portrait") && (
                  <div className="stack-sm" style={{ gap: 4 }}>
                    {data.asideEyebrow && <span className="eyebrow">{data.asideEyebrow}</span>}
                    {data.asideTitle && (
                      <h2 style={{ fontSize: "1.25rem" }}>{data.asideTitle}</h2>
                    )}
                  </div>
                )}

                {data.asideSummary && <p className="muted-copy">{data.asideSummary}</p>}

                {data.asideMeta && data.asideMeta.length > 0 && (
                  <ul
                    className="stack-sm"
                    style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.9rem" }}
                  >
                    {data.asideMeta.map((point) => (
                      <li
                        key={point}
                        style={{ display: "flex", alignItems: "flex-start", gap: 8 }}
                      >
                        <CheckIcon
                          size={16}
                          style={{ color: "var(--color-primary)", marginTop: 3, flexShrink: 0 }}
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {(data.portalLink || data.secondaryPortalLink) && (
                <div
                  className="stack-sm"
                  style={{
                    borderTop: "1px solid var(--color-outline-variant)",
                    paddingTop: 14,
                  }}
                >
                  {data.portalLink && (
                    <ActionLink
                      href={data.portalLink.href}
                      label={data.portalLink.label}
                      className="btn btn-primary"
                    />
                  )}
                  {data.secondaryPortalLink && (
                    <ActionLink
                      href={data.secondaryPortalLink.href}
                      label={data.secondaryPortalLink.label}
                      className="btn btn-secondary"
                    />
                  )}
                </div>
              )}
              </aside>
            </div>
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label={`${data.title} highlights`}>
        <div className="container stack-lg">
          <SectionHeader
            eyebrow={data.highlightsHeading?.eyebrow ?? "KEY HIGHLIGHTS"}
            title={data.highlightsHeading?.title ?? `Why Choose ${data.title}`}
            subtitle={data.highlightsHeading?.subtitle}
          />

          <div className="grid-3">
            {data.highlights.map((item) => (
              <article key={item.title} className="card">
                <span className="badge badge-accent">{item.badge}</span>
                <h3 style={{ fontSize: "1.125rem" }}>{item.title}</h3>
                <p className="muted-copy">{item.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section" aria-label={`${data.title} modules`}>
        <div className="container stack-lg">
          <SectionHeader
            eyebrow={data.modulesHeading?.eyebrow ?? "STRUCTURE & MODULES"}
            title={data.modulesHeading?.title ?? `${data.title} Academic Modules`}
            subtitle={data.modulesHeading?.subtitle}
          />

          <div className="grid-2">
            {data.modules.map((mod) => (
              <article key={mod.title} className="card">
                <span className="mono-meta">{mod.meta}</span>
                <h3 style={{ fontSize: "1.125rem" }}>{mod.title}</h3>
                <p className="muted-copy">{mod.details}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {data.table && (
        <section className="section section-alt" aria-label={data.table.title}>
          <div className="container stack-lg">
            <SectionHeader
              eyebrow={data.table.eyebrow ?? "SCHEDULE & COMPARISON"}
              title={data.table.title}
              subtitle={data.table.subtitle}
            />

            <div className="table-wrap">
              <table className="data-table">
                <thead>
                  <tr>
                    {data.table.headers.map((header) => (
                      <th key={header} scope="col">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {data.table.rows.map((row, rowIndex) => (
                    <tr key={`${row[0] ?? "row"}-${rowIndex}`}>
                      {row.map((cell, cellIndex) => (
                        <td
                          key={`${cell}-${cellIndex}`}
                          style={cellIndex === 0 ? { fontWeight: 600 } : undefined}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      )}

      <section className={faqSectionClass} aria-label={`${data.title} frequently asked questions`}>
        <div className="container stack-lg">
          <SectionHeader
            eyebrow={data.faqsHeading?.eyebrow ?? "FREQUENTLY ASKED QUESTIONS"}
            title={data.faqsHeading?.title ?? `Common Questions on ${data.title}`}
            subtitle={
              data.faqsHeading?.subtitle ??
              "Direct, structured answers for aspirants evaluating KSG India schedules, mediums, and enrollment."
            }
          />
          <AccordionGroup items={data.faqs} />
        </div>
      </section>

      <section className={ctaSectionClass} aria-label={`${data.title} call to action`}>
        <div className="container">
          <div
            className="card"
            style={{
              background: "var(--color-primary)",
              color: "var(--color-on-primary)",
              borderColor: "var(--color-primary)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: 24,
            }}
          >
            <div className="stack-sm" style={{ flex: "1.4 1 300px", minWidth: 0 }}>
              <span
                className="mono-meta"
                style={{
                  color: "var(--color-primary-inverse)",
                  letterSpacing: "0.08em",
                  textTransform: "uppercase",
                  fontWeight: 600,
                }}
              >
                {banner.eyebrow}
              </span>
              <h2 style={{ color: "var(--color-on-primary)" }}>{banner.title}</h2>
              <p style={{ color: "var(--color-primary-inverse)", maxWidth: "60ch", margin: 0 }}>
                {banner.subtitle}
              </p>
            </div>

            <div className="row-wrap" style={{ flexShrink: 0 }}>
              {isExternalHref(banner.primaryHref) ? (
                <ActionLink
                  href={banner.primaryHref}
                  label={banner.primaryLabel}
                  className="btn btn-accent"
                />
              ) : (
                <ButtonLink href={banner.primaryHref} variant="accent">
                  {banner.primaryLabel}
                </ButtonLink>
              )}

              {banner.secondaryLabel &&
                banner.secondaryHref &&
                (isExternalHref(banner.secondaryHref) ? (
                  <ActionLink
                    href={banner.secondaryHref}
                    label={banner.secondaryLabel}
                    className="btn btn-secondary"
                  />
                ) : (
                  <ButtonLink href={banner.secondaryHref} variant="secondary">
                    {banner.secondaryLabel}
                  </ButtonLink>
                ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
