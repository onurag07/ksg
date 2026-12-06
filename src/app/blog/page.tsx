import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import { BLOG_CATEGORIES, BLOG_POSTS, getBlogCategoryBySlug } from "@/lib/data/seed/editorial";

export const metadata: Metadata = {
  title: "UPSC Preparation Blog & Strategy Desk | KSG India",
  description:
    "Read KSG India's original UPSC preparation articles covering IAS Preparation, UPSC Prelims, UPSC Interview Personality Test, and Dr. A.R. Khan Insights.",
};

export default function BlogPage() {
  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Blog" }]} />
            <SectionHeader
              as="h1"
              eyebrow="KSG EDITORIAL & UPSC STRATEGY DESK"
              title="Blog"
              subtitle="Substantive, mentor-reviewed articles on IAS preparation roadmaps, UPSC Prelims elimination precision, Personality Test DAF readiness, and insights from Dr. A.R. Khan."
            />

            <div className="row-wrap" style={{ paddingTop: 4 }}>
              <ButtonLink href="/courses" variant="primary">
                Explore KSG Courses
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Book Free Counseling
              </ButtonLink>
            </div>
          </div>

          <div className="grid-2">
            {BLOG_CATEGORIES.map((category) => {
              const count = BLOG_POSTS.filter((p) => p.category === category.slug).length;
              return (
                <article
                  key={category.slug}
                  className="card card-interactive"
                  style={{
                    background: "var(--color-surface-low)",
                    justifyContent: "space-between",
                  }}
                >
                  <div className="stack-sm">
                    <div className="row-wrap" style={{ justifyContent: "space-between", gap: 8 }}>
                      <span className="badge badge-accent">{category.eyebrow}</span>
                      <span className="mono-meta tabular-nums">{count} articles</span>
                    </div>
                    <h2 style={{ fontSize: "1.35rem" }}>{category.label}</h2>
                    <p className="muted-copy">{category.description}</p>
                  </div>

                  <div style={{ paddingTop: 6 }}>
                    <Link
                      href={`/blog/${category.slug}`}
                      className="btn btn-secondary"
                    >
                      <span>Browse {category.label}</span>
                      <ArrowRightIcon size={16} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section section-alt" aria-label="All UPSC preparation articles">
        <div className="container stack-lg">
          <SectionHeader
            eyebrow="LATEST PREPARATION GUIDES"
            title="All UPSC Strategy & Mentorship Articles"
            subtitle="Every guide includes actionable key takeaways mapped directly to Prelims, Mains, and Interview stages."
          />

          <div className="grid-3">
            {BLOG_POSTS.map((post) => {
              const categoryMeta = getBlogCategoryBySlug(post.category);
              return (
                <article
                  key={post.slug}
                  className="card"
                  style={{ justifyContent: "space-between" }}
                >
                  <div className="stack-sm">
                    <div className="row-wrap" style={{ justifyContent: "space-between", gap: 8 }}>
                      <Link
                        href={`/blog/${post.category}`}
                        className="badge badge-accent"
                        style={{ textDecoration: "none" }}
                      >
                        {categoryMeta?.label ?? post.category}
                      </Link>
                      <span className="mono-meta tabular-nums">
                        {post.readTime} · {post.publishedDate}
                      </span>
                    </div>

                    <p className="mono-meta">
                      {post.stageTag} · By {post.author}
                    </p>
                    <h3 style={{ fontSize: "1.15rem", lineHeight: 1.3 }}>{post.title}</h3>
                    <p className="muted-copy">{post.excerpt}</p>

                    <div
                      className="stack-sm"
                      style={{
                        borderTop: "1px solid var(--color-outline-variant)",
                        paddingTop: 12,
                        marginTop: 4,
                      }}
                    >
                      <span className="eyebrow">KEY TAKEAWAYS</span>
                      <ul
                        className="stack-sm"
                        style={{ listStyle: "none", margin: 0, padding: 0, fontSize: "0.875rem" }}
                      >
                        {post.keyTakeaways.map((takeaway) => (
                          <li
                            key={takeaway}
                            style={{ display: "flex", alignItems: "flex-start", gap: 8 }}
                          >
                            <CheckIcon
                              size={14}
                              style={{ color: "var(--color-primary)", marginTop: 4, flexShrink: 0 }}
                            />
                            <span className="muted-copy">{takeaway}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div style={{ paddingTop: 8 }}>
                    <Link
                      href={`/blog/${post.category}`}
                      style={{
                        fontSize: "0.875rem",
                        fontWeight: 600,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span>More in {categoryMeta?.label ?? post.category}</span>
                      <ArrowRightIcon size={15} />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
