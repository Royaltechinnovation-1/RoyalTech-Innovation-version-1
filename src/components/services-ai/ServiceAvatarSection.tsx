"use client";

import AiAvatarStage from "@/components/services-ai/AiAvatarStage";
import ServiceIcon from "@/components/services-ai/ServiceIcon";
import type { ServiceSpecialist } from "@/data/services-ai-showcase";
import { ArrowRight, ChevronDown, Sparkles } from "lucide-react";
import Link from "next/link";
import type { CSSProperties } from "react";

interface ServiceAvatarSectionProps {
  specialist: ServiceSpecialist;
  index: number;
  total: number;
  isActive: boolean;
  isRevealed: boolean;
  nextSpecialist?: ServiceSpecialist;
  onJumpTo: (id: string) => void;
}

export default function ServiceAvatarSection({
  specialist,
  total,
  isActive,
  isRevealed,
  nextSpecialist,
  onJumpTo,
}: ServiceAvatarSectionProps) {
  const totalLabel = String(total).padStart(2, "0");

  const sectionStyle = {
    "--section-accent": specialist.avatar.accentHex,
    "--section-secondary": specialist.avatar.secondaryHex,
  } as CSSProperties;

  return (
    <section
      id={specialist.id}
      data-section-id={specialist.id}
      className={`rts-service-section ${isActive ? "is-active" : ""} ${
        isRevealed ? "is-revealed" : ""
      }`}
      style={sectionStyle}
      aria-labelledby={`heading-${specialist.id}`}
    >
      {/* Optional legacy hash anchor alias (e.g. /services#business-automation) */}
      {specialist.hashAlias && (
        <span
          id={specialist.hashAlias}
          className="rts-anchor-alias"
          aria-hidden="true"
        />
      )}

      <div className="rts-container">
        <div className="rts-service-grid">
          {/* LEFT COLUMN: Narrative, Quote, Services, Floating Tech Tags, CTA */}
          <div className="rts-service-content">
            <div className="rts-service-meta">
              <span className="rts-service-index">
                {specialist.number}
                <span className="rts-service-index__sep">/</span>
                <span className="rts-service-index__total">{totalLabel}</span>
              </span>
              <span className="rts-service-divider" aria-hidden="true" />
              <span className="rts-service-role">
                <ServiceIcon
                  iconKey={specialist.iconKey}
                  className="rts-service-role__icon"
                />
                <span>
                  {specialist.avatarName} · {specialist.avatarTitle}
                </span>
              </span>
            </div>

            <h2
              id={`heading-${specialist.id}`}
              className="rts-service-title"
            >
              {specialist.serviceName}
            </h2>

            <blockquote className="rts-service-quote">
              <span className="rts-service-quote__mark" aria-hidden="true">
                &ldquo;
              </span>
              {specialist.introduction}
              <span className="rts-service-quote__mark" aria-hidden="true">
                &rdquo;
              </span>
            </blockquote>

            <p className="rts-service-desc">{specialist.description}</p>

            {/* Core Service Capabilities — holographic glass pills */}
            <div className="rts-block">
              <div className="rts-block__label">
                <Sparkles className="rts-block__icon" aria-hidden="true" />
                <span>Capabilities Delivered</span>
              </div>
              <ul className="rts-capabilities" aria-label={`${specialist.serviceName} services`}>
                {specialist.services.map((serviceItem, idx) => (
                  <li
                    key={serviceItem}
                    className="rts-capability-pill"
                    style={{ transitionDelay: `${120 + idx * 45}ms` }}
                  >
                    <span className="rts-capability-pill__beam" aria-hidden="true" />
                    <span>{serviceItem}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Floating Glass Technology Labels */}
            <div className="rts-block">
              <div className="rts-block__label">
                <span className="rts-block__dot" aria-hidden="true" />
                <span>Technology Ecosystem</span>
              </div>
              <div
                className="rts-tech-cloud"
                aria-label={`${specialist.serviceName} technologies`}
              >
                {specialist.technologies.map((tech, idx) => (
                  <span
                    key={tech}
                    className="rts-tech-label"
                    style={{ transitionDelay: `${200 + idx * 40}ms` }}
                  >
                    <span className="rts-tech-label__glow" aria-hidden="true" />
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* CTAs + Next Avatar Transition */}
            <div className="rts-service-actions">
              <Link href={specialist.href} className="rts-btn rts-btn--primary">
                <span>{specialist.ctaLabel}</span>
                <ArrowRight className="rts-btn__icon" aria-hidden="true" />
              </Link>

              {specialist.secondaryLink && (
                <Link
                  href={specialist.secondaryLink.href}
                  className="rts-btn rts-btn--ghost"
                >
                  <span>{specialist.secondaryLink.label}</span>
                  <ArrowRight className="rts-btn__icon" aria-hidden="true" />
                </Link>
              )}

              {nextSpecialist && (
                <button
                  type="button"
                  className="rts-next-cue"
                  onClick={() => onJumpTo(nextSpecialist.id)}
                  aria-label={`Continue to ${nextSpecialist.serviceName} with ${nextSpecialist.avatarName}`}
                >
                  <span>
                    Next: {nextSpecialist.avatarName} ({nextSpecialist.shortLabel})
                  </span>
                  <ChevronDown className="rts-next-cue__icon" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>

          {/* RIGHT COLUMN: 3D AI Avatar Presenter Stage */}
          <div className="rts-service-visual">
            <AiAvatarStage
              avatarName={specialist.avatarName}
              avatarTitle={specialist.avatarTitle}
              badgeText={`Specialist ${specialist.number}/${totalLabel}`}
              avatar={specialist.avatar}
              iconKey={specialist.iconKey}
              floatingChips={specialist.floatingChips}
              hudMetrics={specialist.hudMetrics}
              isActive={isActive}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
