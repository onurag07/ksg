import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRightIcon } from "@/components/ui/Icons";

export function SectionHeader({
  eyebrow,
  title,
  subtitle,
  as = "h2",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  as?: "h1" | "h2";
}) {
  const Heading = as;
  return (
    <div className="stack-sm">
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      <Heading>{title}</Heading>
      {subtitle && <p className="muted-copy" style={{ maxWidth: "65ch" }}>{subtitle}</p>}
    </div>
  );
}

export function Breadcrumbs({ items }: { items: Array<{ label: string; href?: string }> }) {
  return (
    <nav aria-label="Breadcrumb" className="mono-meta" style={{ marginBottom: 16 }}>
      <ol className="row-wrap" style={{ listStyle: "none", margin: 0, padding: 0, gap: 8 }}>
        {items.map((item, idx) => (
          <li key={item.label} className="row-wrap" style={{ gap: 8 }}>
            {idx > 0 && <span aria-hidden="true">/</span>}
            {item.href ? <Link href={item.href}>{item.label}</Link> : <span aria-current="page">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

export function ButtonLink({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: "primary" | "secondary" | "accent";
  children: ReactNode;
}) {
  return (
    <Link href={href} className={`btn btn-${variant}`}>
      {children}
      <ArrowRightIcon size={16} />
    </Link>
  );
}

export function StatGrid({ stats }: { stats: Array<{ value: string; label: string; note?: string }> }) {
  return (
    <div className="grid-4">
      {stats.map((s) => (
        <div key={s.label} className="card">
          <span className="display-serif tabular-nums" style={{ fontSize: "2rem", fontWeight: 600, color: "var(--color-primary)" }}>
            {s.value}
          </span>
          <strong style={{ fontSize: "0.95rem" }}>{s.label}</strong>
          {s.note && <span className="mono-meta">{s.note}</span>}
        </div>
      ))}
    </div>
  );
}
