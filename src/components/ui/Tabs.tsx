"use client";

import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

export interface TabItem {
  id: string;
  label: string;
  content: ReactNode;
}

export function Tabs({ label, items }: { label: string; items: TabItem[] }) {
  const baseId = useId();
  const [activeId, setActiveId] = useState(items[0]?.id ?? "");
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  function onKeyDown(e: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (items.length === 0) return;

    let nextIndex: number | null = null;
    if (e.key === "ArrowRight") {
      nextIndex = (index + 1) % items.length;
    } else if (e.key === "ArrowLeft") {
      nextIndex = (index - 1 + items.length) % items.length;
    } else if (e.key === "Home") {
      nextIndex = 0;
    } else if (e.key === "End") {
      nextIndex = items.length - 1;
    }

    if (nextIndex === null) return;
    e.preventDefault();
    const nextItem = items[nextIndex];
    if (nextItem) {
      setActiveId(nextItem.id);
      tabRefs.current[nextItem.id]?.focus();
    }
  }

  return (
    <div className="stack-md">
      <div role="tablist" aria-label={label} className="tablist">
        {items.map((item, index) => {
          const selected = item.id === activeId;
          return (
            <button
              key={item.id}
              ref={(el) => {
                tabRefs.current[item.id] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${baseId}-${item.id}`}
              aria-selected={selected}
              aria-controls={`panel-${baseId}-${item.id}`}
              tabIndex={selected ? 0 : -1}
              className="tab-btn"
              onClick={() => setActiveId(item.id)}
              onKeyDown={(e) => onKeyDown(e, index)}
            >
              {item.label}
            </button>
          );
        })}
      </div>
      {items.map((item) => {
        const selected = item.id === activeId;
        return (
          <div
            key={item.id}
            role="tabpanel"
            id={`panel-${baseId}-${item.id}`}
            aria-labelledby={`tab-${baseId}-${item.id}`}
            hidden={!selected}
          >
            {selected ? item.content : null}
          </div>
        );
      })}
    </div>
  );
}
