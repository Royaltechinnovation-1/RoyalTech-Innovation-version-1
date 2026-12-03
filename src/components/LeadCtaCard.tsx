"use client";

import { OpenFormButton, leadAccentFor } from "@/components/FormModal";
import type { CSSProperties, ReactNode } from "react";

interface LeadCtaCardProps {
  /** Small coloured label above the title, e.g. "Connect with us". */
  eyebrow: string;
  title: string;
  description: string;
  /** Button text. Opens the shared enquiry popup. */
  buttonLabel: string;
  /** Popup heading. Defaults to the title. */
  popupTitle?: string;
  /** Lead source sent to /api/leads (used for routing in the dashboard and Apps Script). */
  source: string;
  /** Service name; picks the accent colour of the card and popup. */
  service?: string;
  /** Optional small chips shown under the description, e.g. "Reply within 1 working day". */
  chips?: string[];
  children?: ReactNode;
}

/**
 * Replaces inline page forms with the same popup used across the site.
 * Visually matches the service accent colour, so each page feels distinct but consistent.
 */
export default function LeadCtaCard({
  eyebrow,
  title,
  description,
  buttonLabel,
  popupTitle,
  source,
  service,
  chips,
  children,
}: LeadCtaCardProps) {
  const accent = leadAccentFor(service, popupTitle || title);
  const style = { "--lead-accent": accent } as CSSProperties;

  return (
    <div className="lead-cta" style={style}>
      <span className="lead-cta__eyebrow">
        <span className="fm-kicker-dot" aria-hidden="true" />
        {eyebrow}
      </span>
      <h3 className="lead-cta__title">{title}</h3>
      <p className="lead-cta__desc">{description}</p>
      {chips && chips.length > 0 ? (
        <div className="lead-cta__chips">
          {chips.map((chip) => (
            <span key={chip} className="lead-cta__chip">
              {chip}
            </span>
          ))}
        </div>
      ) : null}
      {children}
      <OpenFormButton
        className="lead-cta__btn"
        title={popupTitle || title}
        source={source}
        service={service}
      >
        <span>{buttonLabel}</span>
        <span aria-hidden="true">→</span>
      </OpenFormButton>
    </div>
  );
}
