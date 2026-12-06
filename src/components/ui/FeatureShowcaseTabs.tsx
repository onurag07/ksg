"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRightIcon, CheckIcon } from "@/components/ui/Icons";

export interface FeatureShowcaseTab {
  id: string;
  code: string;
  label: string;
  summary: string;
  title: string;
  badge: string;
  body: string;
  highlights: string[];
  ctaLabel: string;
  ctaHref: string;
}

export interface FeatureShowcaseTabsProps {
  headingId?: string;
  tabs: FeatureShowcaseTab[];
}

export function FeatureShowcaseTabs({ headingId, tabs }: FeatureShowcaseTabsProps) {
  const baseId = useId();
  const [activeId, setActiveId] = useState(tabs[0]?.id ?? "");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  if (tabs.length === 0) {
    return null;
  }

  const currentId = tabs.some((tab) => tab.id === activeId) ? activeId : tabs[0].id;

  function handleKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    let nextIndex: number | null = null;
    if (e.key === "ArrowDown") {
      nextIndex = (index + 1) % tabs.length;
    } else if (e.key === "ArrowUp") {
      nextIndex = (index - 1 + tabs.length) % tabs.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = tabs.length - 1;
    }

    if (nextIndex === null) return;
    e.preventDefault();
    const nextTab = tabs[nextIndex];
    if (nextTab) {
      setActiveId(nextTab.id);
      tabRefs.current[nextTab.id]?.focus();
    }
  }

  return (
    <div className="split-showcase-grid">
      <div
        role="tablist"
        aria-orientation="vertical"
        aria-labelledby={headingId}
        aria-label={headingId ? undefined : "Program highlights"}
        className="split-tab-list"
      >
        {tabs.map((tab, index) => {
          const selected = tab.id === currentId;
          return (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              type="button"
              role="tab"
              id={`split-tab-${baseId}-${tab.id}`}
              aria-selected={selected}
              aria-controls={`split-panel-${baseId}-${tab.id}`}
              tabIndex={selected ? 0 : -1}
              className="split-tab-btn"
              onClick={() => setActiveId(tab.id)}
              onKeyDown={(e) => handleKeyDown(e, index)}
            >
              <span className="split-tab-header">
                <span className="split-tab-code">{tab.code}</span>
                <span className="split-tab-label">{tab.label}</span>
              </span>
              <span className="split-tab-summary">{tab.summary}</span>
            </button>
          );
        })}
      </div>

      <div style={{ minWidth: 0 }}>
        {tabs.map((tab) => {
          const selected = tab.id === currentId;
          return (
            <div
              key={tab.id}
              role="tabpanel"
              id={`split-panel-${baseId}-${tab.id}`}
              aria-labelledby={`split-tab-${baseId}-${tab.id}`}
              hidden={!selected}
              className="split-tab-panel"
            >
              {selected ? (
                <>
                  <div className="editorial-kicker-bar">
                    <span className="badge badge-accent">{tab.badge}</span>
                    <span className="mono-meta">{tab.code}</span>
                  </div>

                  <div className="stack-sm">
                    <h3 className="split-tab-panel-title">{tab.title}</h3>
                    <p className="muted-copy split-tab-panel-body">{tab.body}</p>
                  </div>

                  <ul className="split-tab-highlights">
                    {tab.highlights.map((highlight) => (
                      <li key={highlight} className="split-tab-highlight-item">
                        <CheckIcon size={16} className="split-tab-check" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="split-tab-panel-footer">
                    <Link href={tab.ctaHref} className="btn btn-primary">
                      <span>{tab.ctaLabel}</span>
                      <ArrowRightIcon size={16} />
                    </Link>
                  </div>
                </>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
