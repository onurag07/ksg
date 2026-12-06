"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";

const IN_NUMBER_FORMATTER = new Intl.NumberFormat("en-IN");

export interface MotionRevealProps {
  children: ReactNode;
  className?: string;
  delayMs?: number;
  style?: CSSProperties;
}

/**
 * Scroll-triggered reveal container inspired by 21st.dev Reveal primitives.
 * Keeps content at opacity: 1 before intersection so SSR and axe-core checks
 * never encounter invisible text, then runs a subtle slide-up keyframe once.
 */
export function MotionReveal({
  children,
  className,
  delayMs = 0,
  style,
}: MotionRevealProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === "undefined") return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.disconnect();
            break;
          }
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const combinedClassName = [
    "motion-reveal",
    visible ? "motion-reveal--active" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  const delayValue = delayMs > 0 ? `${delayMs}ms` : undefined;
  const mergedStyle: CSSProperties | undefined =
    delayValue || style
      ? {
          ...(delayValue
            ? { animationDelay: delayValue, transitionDelay: delayValue }
            : {}),
          ...style,
        }
      : undefined;

  return (
    <div
      ref={ref}
      className={combinedClassName}
      data-visible={visible ? "true" : undefined}
      style={mergedStyle}
    >
      {children}
    </div>
  );
}

export interface NumberTickerProps {
  target: number;
  suffix?: string;
  prefix?: string;
  durationMs?: number;
}

/**
 * Animated metric counter inspired by 21st.dev Number Ticker.
 * Initializes to `target` so SSR and static HTML always emit the exact final figure,
 * then counts up smoothly with cubic ease-out when scrolled into view.
 */
export function NumberTicker({
  target,
  suffix = "",
  prefix = "",
  durationMs = 950,
}: NumberTickerProps) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [displayValue, setDisplayValue] = useState(target);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof window === "undefined") return;

    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    if (typeof IntersectionObserver === "undefined") {
      return;
    }

    let rafId: number | null = null;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            observer.disconnect();
            const startTime = performance.now();
            const safeDuration = Math.max(1, durationMs);

            const tick = (now: number) => {
              const progress = Math.min(1, (now - startTime) / safeDuration);
              const eased = 1 - Math.pow(1 - progress, 3);
              setDisplayValue(Math.round(target * eased));

              if (progress < 1) {
                rafId = window.requestAnimationFrame(tick);
              } else {
                setDisplayValue(target);
              }
            };

            rafId = window.requestAnimationFrame(tick);
            break;
          }
        }
      },
      { threshold: 0.1 },
    );

    observer.observe(node);

    return () => {
      observer.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [durationMs, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefix}
      {IN_NUMBER_FORMATTER.format(displayValue)}
      {suffix}
    </span>
  );
}
