"use client";

import type { ServiceSpecialist } from "@/data/services-ai-showcase";

interface ServiceProgressRailProps {
  specialists: ServiceSpecialist[];
  activeIndex: number;
  visible: boolean;
  onSelect: (id: string) => void;
}

/**
 * Floating service progress indicator (01/10 .. 10/10) and vertical
 * navigation rail on desktop viewports.
 */
export default function ServiceProgressRail({
  specialists,
  activeIndex,
  visible,
  onSelect,
}: ServiceProgressRailProps) {
  const safeIndex = Math.max(0, Math.min(activeIndex, specialists.length - 1));
  const current = specialists[safeIndex];
  const totalLabel = String(specialists.length).padStart(2, "0");

  return (
    <aside
      className={`rts-rail ${visible ? "is-visible" : ""}`}
      aria-label="Services section navigation"
    >
      <div className="rts-rail__counter" aria-live="polite">
        <span className="rts-rail__num">{current.number}</span>
        <span className="rts-rail__sep">/</span>
        <span className="rts-rail__total">{totalLabel}</span>
      </div>

      <nav className="rts-rail__nav" aria-label="Jump to service specialist">
        {specialists.map((item, idx) => {
          const isCurrent = idx === safeIndex;
          return (
            <button
              key={item.id}
              type="button"
              className={`rts-rail__item ${isCurrent ? "is-active" : ""}`}
              onClick={() => onSelect(item.id)}
              aria-current={isCurrent ? "step" : undefined}
              aria-label={`Section ${item.number}: ${item.serviceName} with ${item.avatarName}`}
            >
              <span className="rts-rail__tooltip">
                <span className="rts-rail__tooltip-num">{item.number}</span>
                <span>{item.shortLabel}</span>
              </span>
              <span className="rts-rail__dot" />
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
