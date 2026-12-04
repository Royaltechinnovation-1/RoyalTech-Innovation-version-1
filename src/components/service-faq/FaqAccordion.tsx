"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useId, useRef, useState } from "react";
import "./service-faq.css";

export type ServiceFaqItem = {
  question: string;
  answer: string;
};

export function FaqAccordion({
  items,
  prefix,
}: {
  items: readonly ServiceFaqItem[];
  prefix: string;
}) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  const listRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const list = listRef.current;
    const intro = list
      ?.closest<HTMLElement>("[data-faq-layout]")
      ?.querySelector<HTMLElement>("[data-faq-intro]");
    if (!list || !intro) return;

    const syncHeight = () => {
      list.style.height = `${intro.offsetHeight}px`;
    };

    syncHeight();

    const observer =
      typeof ResizeObserver === "undefined"
        ? null
        : new ResizeObserver(syncHeight);
    observer?.observe(intro);
    window.addEventListener("resize", syncHeight);

    return () => {
      observer?.disconnect();
      window.removeEventListener("resize", syncHeight);
      list.style.height = "";
    };
  }, []);

  return (
    <div className={`${prefix}-faq-list`} data-faq-list ref={listRef}>
      {items.map((item, index) => {
        const isOpen = open === index;
        const panelId = `${baseId}-panel-${index}`;
        const buttonId = `${baseId}-button-${index}`;
        return (
          <div
            className={`${prefix}-faq-item${isOpen ? " is-open" : ""}`}
            key={item.question}
          >
            <h3>
              <button
                type="button"
                id={buttonId}
                className={`${prefix}-faq-trigger`}
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : index)}
              >
                <span className={`${prefix}-faq-number`}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={`${prefix}-faq-question`}>
                  {item.question}
                </span>
                <ChevronDown
                  className={`${prefix}-faq-chevron`}
                  size={18}
                  aria-hidden="true"
                />
              </button>
            </h3>
            <div
              className={`${prefix}-faq-panel`}
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              aria-hidden={!isOpen}
            >
              <div className={`${prefix}-faq-panel-inner`}>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
