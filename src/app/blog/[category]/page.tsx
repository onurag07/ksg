import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckIcon } from "@/components/ui/Icons";
import { Breadcrumbs, ButtonLink, SectionHeader } from "@/components/ui/Primitives";
import {
  BLOG_CATEGORIES,
  BLOG_CATEGORY_SLUGS,
  type BlogCategorySlug,
  getBlogCategoryBySlug,
  getBlogPostsByCategory,
} from "@/lib/data/seed/editorial";

export const dynamicParams = false;

export function generateStaticParams(): Array<{ category: BlogCategorySlug }> {
  return BLOG_CATEGORY_SLUGS.map((category) => ({ category }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ category: string }>;
}): Promise<Metadata> {
  const { category } = await params;
  const categoryMeta = getBlogCategoryBySlug(category);
  if (!categoryMeta) {
    return { title: "Blog Category Not Found" };
  }
  return {
    title: `${categoryMeta.label} | KSG India Blog`,
    description: categoryMeta.description,
  };
}

export default async function BlogCategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;
  const categoryMeta = getBlogCategoryBySlug(category);
  if (!categoryMeta) {
    notFound();
  }

  const articles = getBlogPostsByCategory(categoryMeta.slug);

  return (
    <>
      <section className="section" style={{ background: "var(--color-surface)" }}>
        <div className="container stack-lg">
          <div className="stack-md">
            <Breadcrumbs
              items={[
                { label: "Home", href: "/" },
                { label: "Blog", href: "/blog" },
                { label: categoryMeta.label },
              ]}
            />

            <SectionHeader
              as="h1"
              eyebrow={categoryMeta.eyebrow}
              title={categoryMeta.label}
              subtitle={categoryMeta.description}
            />

            <div className="row-wrap" style={{ paddingTop: 4 }}>
              <ButtonLink href={categoryMeta.recommendedHref} variant="primary">
                {categoryMeta.recommendedLabel}
              </ButtonLink>
              <ButtonLink href="/contact" variant="secondary">
                Book Free Counseling
              </ButtonLink>
            </div>
          </div>

          <nav aria-label="Blog categories" className="row-wrap" style={{ gap: 8 }}>
            <Link href="/blog" className="btn btn-secondary">
              All Articles
            </Link>
            {BLOG_CATEGORIES.map((cat) => {
              const isCurrent = cat.slug === categoryMeta.slug;
              return (
                <Link
                  key={cat.slug}
                  href={`/blog/${cat.slug}`}
                  className={isCurrent ? "btn btn-primary" : "btn btn-secondary"}
                  aria-current={isCurrent ? "page" : undefined}
                >
                  {cat.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </section>

      <section className="section section-alt" aria-label={`${categoryMeta.label} articles`}>
        <div className="container stack-lg">
          <SectionHeader
            eyebrow={`${articles.length} CURATED GUIDES`}
            title={`${categoryMeta.label} Articles & Key Takeaways`}
            subtitle="Structured UPSC preparation insights prepared by KSG faculty and mentors."
          />

          <div className="grid-3">
            {articles.map((post) => (
              <article
                key={post.slug}
                className="card"
                style={{ justifyContent: "space-between" }}
              >
                <div className="stack-sm">
                  <div className="row-wrap" style={{ justifyContent: "space-between", gap: 8 }}>
                    <span className="badge badge-accent">{post.stageTag}</span>
                    <span className="mono-meta tabular-nums">
                      {post.readTime} · {post.publishedDate}
                    </span>
                  </div>

                  <p className="mono-meta">By {post.author}</p>
                  <h2 style={{ fontSize: "1.2rem", lineHeight: 1.3 }}>{post.title}</h2>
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
              </article>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
