"use client";

import { useFormModal } from "@/components/FormModal";
import AiAvatarStage from "@/components/services-ai/AiAvatarStage";
import BackgroundVideo from "@/components/services-ai/BackgroundVideo";
import ServiceAvatarSection from "@/components/services-ai/ServiceAvatarSection";
import ServiceProgressRail from "@/components/services-ai/ServiceProgressRail";
import {
  FINAL_CTA_CONTENT,
  HERO_PRESENTER,
  SERVICE_SPECIALISTS,
  type AvatarAssetConfig,
  type ServiceSpecialist,
} from "@/data/services-ai-showcase";
import "@/styles/services-ai-showcase.css";
import { ArrowRight, ChevronDown, MessageSquareText, Sparkles } from "lucide-react";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

interface ServicesAiShowcaseProps {
  rootClass?: string;
  heroAvatar?: AvatarAssetConfig;
  specialists?: ServiceSpecialist[];
}

export default function ServicesAiShowcase({
  rootClass = "",
  heroAvatar = HERO_PRESENTER.avatar,
  specialists = SERVICE_SPECIALISTS,
}: ServicesAiShowcaseProps) {
  const { openForm } = useFormModal();
  const [activeIndex, setActiveIndex] = useState(0);
  const [inServicesBand, setInServicesBand] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({
    [specialists[0].id]: true,
  });

  const servicesWrapRef = useRef<HTMLDivElement | null>(null);

  const jumpToSection = useCallback((id: string) => {
    const el = document.getElementById(id);
    if (!el) return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    el.scrollIntoView({
      behavior: prefersReduced ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  // Track which service section is active and reveal sections smoothly as they enter.
  useEffect(() => {
    const sectionNodes = Array.from(
      document.querySelectorAll<HTMLElement>("[data-section-id]")
    );
    if (sectionNodes.length === 0) return;

    const activeObserver = new IntersectionObserver(
      (entries) => {
        // Pick the most visible intersecting section.
        let bestEntry: IntersectionObserverEntry | null = null;
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          if (
            !bestEntry ||
            entry.intersectionRatio > bestEntry.intersectionRatio
          ) {
            bestEntry = entry;
          }
        }
        if (bestEntry) {
          const id = (bestEntry.target as HTMLElement).dataset.sectionId;
          const idx = specialists.findIndex((s) => s.id === id);
          if (idx !== -1) {
            setActiveIndex(idx);
          }
        }
      },
      {
        rootMargin: "-28% 0px -28% 0px",
        threshold: [0.15, 0.35, 0.6],
      }
    );

    const revealObserver = new IntersectionObserver(
      (entries) => {
        const newlyVisible: string[] = [];
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = (entry.target as HTMLElement).dataset.sectionId;
            if (id) newlyVisible.push(id);
          }
        }
        if (newlyVisible.length > 0) {
          setRevealedIds((prev) => {
            let changed = false;
            const next = { ...prev };
            for (const id of newlyVisible) {
              if (!next[id]) {
                next[id] = true;
                changed = true;
              }
            }
            return changed ? next : prev;
          });
        }
      },
      { rootMargin: "0px 0px -10% 0px", threshold: 0.08 }
    );

    sectionNodes.forEach((node) => {
      activeObserver.observe(node);
      revealObserver.observe(node);
    });

    return () => {
      activeObserver.disconnect();
      revealObserver.disconnect();
    };
  }, [specialists]);

  // Show the vertical service progress rail only while scrolling through the 10 service sections.
  useEffect(() => {
    const wrap = servicesWrapRef.current;
    if (!wrap) return;

    const bandObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setInServicesBand(entry.isIntersecting);
        }
      },
      { rootMargin: "-15% 0px -15% 0px", threshold: 0.02 }
    );

    bandObserver.observe(wrap);
    return () => bandObserver.disconnect();
  }, []);

  // Honor inbound hash links such as /services#business-automation or /services#ai-generative-ai.
  useEffect(() => {
    const hash = window.location.hash.replace(/^#/, "");
    if (!hash) return;
    const match = specialists.find(
      (s) => s.id === hash || s.hashAlias === hash
    );
    if (!match) return;
    const idx = specialists.indexOf(match);
    const frameId = requestAnimationFrame(() => {
      if (idx !== -1) {
        setActiveIndex(idx);
        setRevealedIds((prev) => ({ ...prev, [match.id]: true }));
      }
      jumpToSection(match.id);
    });
    return () => cancelAnimationFrame(frameId);
  }, [jumpToSection, specialists]);

  const activeSpecialist = specialists[activeIndex] ?? specialists[0];

  return (
    <div className={`rts-ai-page ${rootClass}`}>
      {/* Continuous full-page background video — mounted once so it never restarts */}
      <BackgroundVideo accentHex={activeSpecialist.avatar.accentHex} />

      <div className="rts-ai-content">
        {/* ================================================================
            1. HERO INTRODUCTION
           ================================================================ */}
        <section
          className="rts-hero"
          aria-labelledby="services-hero-heading"
        >
          <div className="rts-container">
            <div className="rts-hero-grid">
              <div className="rts-hero-copy">
                <div className="rts-hero-eyebrow">
                  <span className="rts-hero-eyebrow__dot" aria-hidden="true" />
                  <span>{HERO_PRESENTER.eyebrow}</span>
                </div>

                <h1 id="services-hero-heading" className="rts-hero-title">
                  {HERO_PRESENTER.headline}
                </h1>

                <p className="rts-hero-sub">
                  {HERO_PRESENTER.supportingText}
                </p>

                <div className="rts-hero-actions">
                  <button
                    type="button"
                    className="rts-btn rts-btn--primary"
                    onClick={() => jumpToSection(specialists[0].id)}
                  >
                    <span>{HERO_PRESENTER.primaryCta}</span>
                    <ArrowRight className="rts-btn__icon" aria-hidden="true" />
                  </button>

                  <button
                    type="button"
                    className="rts-btn rts-btn--secondary"
                    onClick={() =>
                      openForm({
                        title: "Talk to Our Team",
                        source: "services-hero-cta",
                      })
                    }
                  >
                    <MessageSquareText
                      className="rts-btn__icon"
                      aria-hidden="true"
                    />
                    <span>{HERO_PRESENTER.secondaryCta}</span>
                  </button>
                </div>

                {/* Quick Interactive Specialist Strip */}
                <div className="rts-hero-strip" aria-label="Quick jump to services">
                  <span className="rts-hero-strip__label">
                    10 Digital Specialists
                  </span>
                  <div className="rts-hero-strip__list">
                    {specialists.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        className="rts-hero-strip__pill"
                        onClick={() => jumpToSection(item.id)}
                      >
                        <span className="rts-hero-strip__num">{item.number}</span>
                        <span>{item.shortLabel}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="rts-hero-visual">
                <AiAvatarStage
                  avatarName={HERO_PRESENTER.avatarName}
                  avatarTitle={HERO_PRESENTER.avatarTitle}
                  badgeText={HERO_PRESENTER.statusLabel}
                  avatar={heroAvatar}
                  iconKey="presenter"
                  floatingChips={HERO_PRESENTER.floatingChips}
                  hudMetrics={[
                    { label: "Practices", value: "10 Core Domains" },
                    { label: "Delivery", value: "AI · Cloud · Web" },
                  ]}
                  isActive
                  priority
                />
              </div>
            </div>
          </div>

          <button
            type="button"
            className="rts-scroll-indicator"
            onClick={() => jumpToSection(specialists[0].id)}
            aria-label="Scroll down to explore services"
          >
            <span className="rts-scroll-indicator__text">
              Scroll to Meet the Specialists
            </span>
            <span className="rts-scroll-indicator__track" aria-hidden="true">
              <span className="rts-scroll-indicator__beam" />
            </span>
            <ChevronDown
              className="rts-scroll-indicator__chevron"
              aria-hidden="true"
            />
          </button>
        </section>

        {/* ================================================================
            2. SERVICE SECTIONS — 10 AI AVATAR INTRODUCTIONS
           ================================================================ */}
        <div ref={servicesWrapRef} className="rts-services-track">
          {/* Compact mobile/tablet sticky progress indicator */}
          <div
            className={`rts-mobile-hud ${inServicesBand ? "is-visible" : ""}`}
            aria-live="polite"
          >
            <span className="rts-mobile-hud__count">
              {activeSpecialist.number} / {String(specialists.length).padStart(2, "0")}
            </span>
            <span className="rts-mobile-hud__sep" aria-hidden="true">
              ·
            </span>
            <span className="rts-mobile-hud__name">
              {activeSpecialist.avatarName} — {activeSpecialist.serviceName}
            </span>
          </div>

          {specialists.map((specialist, idx) => (
            <ServiceAvatarSection
              key={specialist.id}
              specialist={specialist}
              index={idx}
              total={specialists.length}
              isActive={activeIndex === idx}
              isRevealed={Boolean(revealedIds[specialist.id])}
              nextSpecialist={specialists[idx + 1]}
              onJumpTo={jumpToSection}
            />
          ))}
        </div>

        {/* Desktop floating vertical progress indicator & navigation rail */}
        <ServiceProgressRail
          specialists={specialists}
          activeIndex={activeIndex}
          visible={inServicesBand}
          onSelect={jumpToSection}
        />

        {/* ================================================================
            3. FINAL CTA SECTION
           ================================================================ */}
        <section
          className="rts-final-cta"
          aria-labelledby="services-final-cta-heading"
        >
          <div className="rts-container">
            <div className="rts-final-card">
              <div className="rts-final-card__glow" aria-hidden="true" />
              <div className="rts-final-card__eyebrow">
                <Sparkles className="rts-final-card__icon" aria-hidden="true" />
                <span>{FINAL_CTA_CONTENT.eyebrow}</span>
              </div>

              <h2
                id="services-final-cta-heading"
                className="rts-final-card__title"
              >
                {FINAL_CTA_CONTENT.headline}
              </h2>

              <p className="rts-final-card__desc">
                {FINAL_CTA_CONTENT.description}
              </p>

              <div className="rts-final-card__actions">
                <button
                  type="button"
                  className="rts-btn rts-btn--primary rts-btn--lg"
                  onClick={() =>
                    openForm({
                      title: "Start Your Project",
                      source: "services-final-cta",
                    })
                  }
                >
                  <span>{FINAL_CTA_CONTENT.primaryCta}</span>
                  <ArrowRight className="rts-btn__icon" aria-hidden="true" />
                </button>

                <Link
                  href="/contact"
                  className="rts-btn rts-btn--secondary rts-btn--lg"
                >
                  <span>{FINAL_CTA_CONTENT.secondaryCta}</span>
                  <ArrowRight className="rts-btn__icon" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
