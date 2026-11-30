"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useFormModal } from "@/components/FormModal";
import { INDUSTRIES } from "@/data/dm-page";

/**
 * Fades + lifts its children in when they scroll into view.
 * Content is fully visible on the server and for reduced-motion users; the hidden starting
 * state is applied only after mount, and only to blocks that are still below the fold.
 */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return;

    el.classList.add("dm-pre");
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.classList.add("dm-in");
          io.disconnect();
        }
      },
      { threshold: 0.14, rootMargin: "0px 0px -6% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}

/** Opens the shared lead form. `service` is stored with the lead so sales can see the entry point. */
export function LeadButton({
  title = "Book a Free Consultation",
  service,
  className = "dm-btn dm-btn--primary",
  children,
}: {
  title?: string;
  service: string;
  className?: string;
  children: ReactNode;
}) {
  const { openForm } = useFormModal();
  return (
    <button
      type="button"
      className={className}
      onClick={() =>
        openForm({ title, source: "digital-marketing-page", service })
      }
    >
      {children}
    </button>
  );
}

/** Accessible accordion. Closed answers stay in the DOM (inert), so the text remains indexable. */
export function FaqAccordion({ items }: { items: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="dm-acc">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className={`dm-acc-i${isOpen ? " on" : ""}`}>
            <h3 className="dm-acc-h">
              <button
                type="button"
                id={`dm-faq-q-${i}`}
                aria-expanded={isOpen}
                aria-controls={`dm-faq-a-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span className="dm-acc-n" aria-hidden="true">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="dm-acc-q">{f.q}</span>
                <span className="dm-acc-ic" aria-hidden="true" />
              </button>
            </h3>
            <div
              id={`dm-faq-a-${i}`}
              role="region"
              aria-labelledby={`dm-faq-q-${i}`}
              className="dm-acc-p"
              inert={!isOpen}
            >
              <div>
                <p>{f.a}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

/** Industry picker: the list on the left drives a blueprint panel on the right. */
export function IndustryExplorer() {
  const [active, setActive] = useState(0);
  const ind = INDUSTRIES[active];

  return (
    <div className="dm-ind">
      <div className="dm-ind-list" role="group" aria-label="Choose an industry">
        {INDUSTRIES.map((it, i) => (
          <button
            key={it.id}
            type="button"
            aria-pressed={active === i}
            className={`dm-ind-btn${active === i ? " on" : ""}`}
            onClick={() => setActive(i)}
          >
            <span className="dm-ind-n">{String(i + 1).padStart(2, "0")}</span>
            <span className="dm-ind-name">{it.name}</span>
          </button>
        ))}
      </div>

      <aside className="dm-ind-panel" aria-live="polite">
        <span className="dm-ind-tag">Industry blueprint</span>
        <h3>{ind.name}</h3>
        <p>{ind.text}</p>

        <div className="dm-ind-preview" aria-hidden="true">
          <div className="dm-ind-search">
            <span className="dm-ind-q">{ind.query}</span>
          </div>
          <div className="dm-ind-headline">{ind.headline}</div>
          <span className="dm-ind-cta">{ind.cta}</span>
        </div>

        <div className="dm-ind-mix">
          <span>Channel mix</span>
          <ul>
            {ind.channels.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>

        <LeadButton
          title="Request an Industry Plan"
          service={`Industry: ${ind.name}`}
          className="dm-btn dm-btn--white dm-btn--block"
        >
          Request an Industry Plan
        </LeadButton>
      </aside>
    </div>
  );
}
