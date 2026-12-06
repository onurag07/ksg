import { MotionReveal, NumberTicker } from "@/components/ui/MotionPrimitives";

export interface StatsBentoPrimaryStat {
  badge?: string;
  value: string;
  title: string;
  description: string;
}

export interface StatsBentoSecondaryStat {
  eyebrow?: string;
  headline: string;
  subtitle: string;
  bars?: readonly number[];
  caption?: string;
}

export interface StatsBentoTertiaryStat {
  value: string;
  label: string;
  note?: string;
  accent?: string;
}

export interface StatsBentoProps {
  primaryStat?: StatsBentoPrimaryStat;
  secondaryStat?: StatsBentoSecondaryStat;
  tertiaryStats?: readonly StatsBentoTertiaryStat[];
}

const DEFAULT_PRIMARY_STAT: StatsBentoPrimaryStat = {
  badge: "KSG Track Record · Since 2008",
  value: "2,400+",
  title: "UPSC Civil Services Selections",
  description:
    "Consistent IAS, IPS, IFS, and Allied Services rankers mentored through structured GS, AWSDP+, and PMP cohorts.",
};

const DEFAULT_SECONDARY_STAT: StatsBentoSecondaryStat = {
  eyebrow: "All-India Top Merit",
  headline: "Multiple AIR 1",
  subtitle: "Ishita Kishore · Shruti Sharma · Tina Dabi",
  bars: [34, 42, 48, 56, 63, 70, 78, 86, 94, 100],
  caption: "3x All-India Highest GS Score in 5 Years",
};

const DEFAULT_TERTIARY_STATS: readonly [StatsBentoTertiaryStat, StatsBentoTertiaryStat] = [
  {
    value: "18 Years",
    label: "Mentorship Since 2008",
    note: "Led by Dr. A.R. Khan",
  },
  {
    value: "8 City Campuses + KOL",
    label: "Offline & Live Hybrid",
    note: "Consistent curriculum across India & online",
    accent: "★",
  },
];

/** Render leading numeric stats with NumberTicker while preserving non-numeric headlines. */
function renderAnimatedMetric(rawValue: string) {
  const match = rawValue.trim().match(/^(\d[\d,]*)(\+|(?:\s+[A-Za-z]+))?$/);
  if (!match) {
    return rawValue;
  }

  const parsed = Number.parseInt(match[1].replaceAll(",", ""), 10);
  if (!Number.isFinite(parsed)) {
    return rawValue;
  }

  const suffix = match[2] ?? "";
  return <NumberTicker target={parsed} suffix={suffix} />;
}

/** Asymmetric 6-column editorial statistics bento for KSG outcomes. */
export function StatsBento({
  primaryStat,
  secondaryStat,
  tertiaryStats,
}: StatsBentoProps) {
  const primary = primaryStat ?? DEFAULT_PRIMARY_STAT;
  const secondary = secondaryStat ?? DEFAULT_SECONDARY_STAT;
  const tertiaryA = tertiaryStats?.[0] ?? DEFAULT_TERTIARY_STATS[0];
  const tertiaryB = tertiaryStats?.[1] ?? DEFAULT_TERTIARY_STATS[1];

  const rawBars = secondary.bars && secondary.bars.length > 0 ? secondary.bars : DEFAULT_SECONDARY_STAT.bars!;
  const bars = rawBars.slice(0, 10).map((value) => Math.min(100, Math.max(12, value)));

  return (
    <MotionReveal>
      <div className="bento-stats-grid">
        <article className="bento-stat-anchor">
          <div className="stack-sm">
            {primary.badge && (
              <span className="badge badge-accent">{primary.badge}</span>
            )}
            <span className="display-serif tabular-nums bento-anchor-value">
              {renderAnimatedMetric(primary.value)}
            </span>
          </div>
          <div className="stack-sm" style={{ gap: 6 }}>
            <strong className="bento-anchor-title">{primary.title}</strong>
            <p className="bento-anchor-desc">{primary.description}</p>
          </div>
        </article>

        <article className="bento-stat-card bento-stat-card--surface-low bento-stat-trend">
          <div className="stack-sm" style={{ gap: 6 }}>
            {secondary.eyebrow && (
              <span className="eyebrow">{secondary.eyebrow}</span>
            )}
            <div className="bento-trend-header">
              <span className="display-serif tabular-nums bento-card-value">
                {renderAnimatedMetric(secondary.headline)}
              </span>
              {secondary.caption && (
                <span className="mono-meta">{secondary.caption}</span>
              )}
            </div>
            <p className="muted-copy" style={{ fontSize: "0.875rem" }}>
              {secondary.subtitle}
            </p>
          </div>

          <div className="bento-stat-bars" aria-hidden="true">
            {bars.map((heightPct, index) => (
              <span
                key={`${index}-${heightPct}`}
                className={
                  index >= bars.length - 3
                    ? "bento-bar bento-bar--accent bento-bar--animated"
                    : "bento-bar bento-bar--animated"
                }
                style={{
                  height: `${heightPct}%`,
                  animationDelay: `${index * 45}ms`,
                }}
              />
            ))}
          </div>
        </article>

        <article className="bento-stat-card bento-stat-compact">
          <span className="display-serif tabular-nums bento-compact-value">
            {renderAnimatedMetric(tertiaryA.value)}
          </span>
          <div className="stack-sm" style={{ gap: 4 }}>
            <strong style={{ fontSize: "0.95rem", color: "var(--color-ink)" }}>
              {tertiaryA.label}
            </strong>
            {tertiaryA.note && (
              <span className="mono-meta">{tertiaryA.note}</span>
            )}
          </div>
        </article>

        <article className="bento-stat-card bento-stat-card--surface-low bento-stat-wide">
          <div className="bento-wide-top">
            <span className="bento-circle-badge" aria-hidden="true">
              {tertiaryB.accent ?? "★"}
            </span>
            <span className="display-serif tabular-nums bento-wide-value">
              {renderAnimatedMetric(tertiaryB.value)}
            </span>
          </div>
          <div className="stack-sm" style={{ gap: 4 }}>
            <strong style={{ fontSize: "0.95rem", color: "var(--color-ink)" }}>
              {tertiaryB.label}
            </strong>
            {tertiaryB.note && (
              <span className="mono-meta">{tertiaryB.note}</span>
            )}
          </div>
        </article>
      </div>
    </MotionReveal>
  );
}
