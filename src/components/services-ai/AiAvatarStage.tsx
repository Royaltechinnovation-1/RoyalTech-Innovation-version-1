"use client";

import type {
  AvatarAssetConfig,
  HolographicMetric,
  ServiceSpecialist,
} from "@/data/services-ai-showcase";
import ServiceIcon from "@/components/services-ai/ServiceIcon";
import { useLiteMedia } from "@/hooks/useLiteMedia";
import { useState, type CSSProperties } from "react";

interface AiAvatarStageProps {
  avatarName: string;
  avatarTitle: string;
  badgeText: string;
  avatar: AvatarAssetConfig;
  iconKey: ServiceSpecialist["iconKey"] | "presenter";
  floatingChips: [string, string, string];
  hudMetrics?: [HolographicMetric, HolographicMetric];
  isActive: boolean;
  priority?: boolean;
}

/**
 * Reusable 3D AI Avatar Presenter Stage.
 *
 * Asset resolution order (zero-code swap):
 *   1. `avatar.videoSrc` (e.g. `/avatars/alex-web.mp4`) if present & loadable
 *   2. `avatar.imageSrc` (e.g. `/avatars/alex-web.webp`) transparent PNG/WebP
 *   3. Refined realistic-proportioned holographic human presenter silhouette
 *      with biometric depth rings, idle breathing, subtle head sway, and
 *      presentation gesture lighting.
 */
export default function AiAvatarStage({
  avatarName,
  avatarTitle,
  badgeText,
  avatar,
  iconKey,
  floatingChips,
  hudMetrics: _hudMetrics,
  isActive,
  priority = false,
}: AiAvatarStageProps) {
  void _hudMetrics;
  const lite = useLiteMedia();
  const [videoFailed, setVideoFailed] = useState(!avatar.videoSrc);
  const [imageFailed, setImageFailed] = useState(!avatar.imageSrc);

  const initials = avatarName
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const stageStyle = {
    "--avatar-accent": avatar.accentHex,
    "--avatar-secondary": avatar.secondaryHex,
  } as CSSProperties;

  // Prefer still image on mobile — avatar video can be multi‑MB.
  const showVideo = !lite && Boolean(avatar.videoSrc) && !videoFailed;
  const showImage = !showVideo && Boolean(avatar.imageSrc) && !imageFailed;
  const showHologramFallback = !showVideo && !showImage;

  return (
    <div
      className={`rts-avatar-stage ${isActive ? "is-active" : ""} ${
        avatar.gazeDirection === "left" ? "gaze-left" : "gaze-center"
      }`}
      style={stageStyle}
    >
      {/* Subtle volumetric studio glow behind the avatar */}
      <div className="rts-avatar-stage__aura" aria-hidden="true" />
      <div className="rts-avatar-stage__platform" aria-hidden="true" />

      {/* 3D orbital holographic rings */}
      <div className="rts-avatar-stage__orbit rts-avatar-stage__orbit--outer" aria-hidden="true" />
      <div className="rts-avatar-stage__orbit rts-avatar-stage__orbit--inner" aria-hidden="true" />

      {/* Floating glass 3D technology badges around the stage */}
      <div className="rts-avatar-chip rts-avatar-chip--tl" aria-hidden="true">
        <span className="rts-avatar-chip__dot" />
        <span>{floatingChips[0]}</span>
      </div>
      <div className="rts-avatar-chip rts-avatar-chip--tr" aria-hidden="true">
        <ServiceIcon iconKey={iconKey} className="rts-avatar-chip__icon" />
        <span>{floatingChips[1]}</span>
      </div>
      <div className="rts-avatar-chip rts-avatar-chip--bl" aria-hidden="true">
        <span className="rts-avatar-chip__pulse" />
        <span>{floatingChips[2]}</span>
      </div>

      {/* Main 3D Presenter Vessel */}
      <div className="rts-avatar-vessel">
        <div className="rts-avatar-vessel__frame">
          {/* Top subtle HUD status bar */}
          <div className="rts-avatar-vessel__top">
            <span className="rts-avatar-vessel__live">
              <span className="rts-avatar-vessel__live-dot" />
              {badgeText}
            </span>
            <span className="rts-avatar-vessel__wave" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
            </span>
          </div>

          {/* Avatar visual layer with idle breathing, subtle head sway & gesture motion */}
          <div className="rts-avatar-figure">
            {showVideo && (
              <video
                className="rts-avatar-figure__media"
                src={avatar.videoSrc}
                autoPlay
                muted
                loop
                playsInline
                preload={priority ? "metadata" : "none"}
                onError={() => setVideoFailed(true)}
                aria-label={avatar.alt}
              />
            )}

            {showImage && (
              // Native <img> with lazy loading avoids Next/Image build-time errors
              // when optional `/public/avatars/*.webp` assets are not yet dropped in.
              // eslint-disable-next-line @next/next/no-img-element
              <img
                className="rts-avatar-figure__media"
                src={avatar.imageSrc}
                alt={avatar.alt}
                loading={priority ? "eager" : "lazy"}
                decoding="async"
                onError={() => setImageFailed(true)}
              />
            )}

            {showHologramFallback && (
              <div
                className="rts-avatar-hologram"
                role="img"
                aria-label={avatar.alt}
                data-asset-slot={avatar.assetSlot ?? avatar.imageSrc}
              >
                <div className="rts-avatar-hologram__scan" aria-hidden="true" />

                {/* Realistic-proportioned human presenter holographic silhouette */}
                <svg
                  viewBox="0 0 360 440"
                  className="rts-avatar-hologram__svg"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id={`holo-body-${avatarName}`}
                      x1="180"
                      y1="44"
                      x2="180"
                      y2="420"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="var(--avatar-accent)" stopOpacity="0.9" />
                      <stop offset="52%" stopColor="#e2f3ff" stopOpacity="0.52" />
                      <stop offset="100%" stopColor="var(--avatar-secondary)" stopOpacity="0.06" />
                    </linearGradient>
                    <linearGradient
                      id={`holo-rim-${avatarName}`}
                      x1="96"
                      y1="60"
                      x2="264"
                      y2="390"
                      gradientUnits="userSpaceOnUse"
                    >
                      <stop offset="0%" stopColor="#f8fafc" stopOpacity="0.88" />
                      <stop offset="48%" stopColor="var(--avatar-accent)" stopOpacity="0.65" />
                      <stop offset="100%" stopColor="var(--avatar-secondary)" stopOpacity="0.1" />
                    </linearGradient>
                    <radialGradient
                      id={`holo-core-${avatarName}`}
                      cx="50%"
                      cy="38%"
                      r="48%"
                    >
                      <stop offset="0%" stopColor="var(--avatar-accent)" stopOpacity="0.34" />
                      <stop offset="100%" stopColor="var(--avatar-accent)" stopOpacity="0" />
                    </radialGradient>
                  </defs>

                  {/* Soft studio rim halo */}
                  <ellipse cx="180" cy="185" rx="135" ry="150" fill={`url(#holo-core-${avatarName})`} />

                  {/* Subtle depth arcs */}
                  <circle
                    cx="180"
                    cy="176"
                    r="128"
                    stroke="var(--avatar-accent)"
                    strokeOpacity="0.16"
                    strokeWidth="1"
                    strokeDasharray="4 8"
                  />
                  <circle
                    cx="180"
                    cy="176"
                    r="96"
                    stroke="#f8fafc"
                    strokeOpacity="0.12"
                    strokeWidth="1"
                  />

                  {/* Subtle animated head group */}
                  <g className="rts-avatar-hologram__head">
                    {/* Human head contour (realistic executive proportions) */}
                    <path
                      d="M180 62C151 62 133 84 133 116C133 145 147 171 164 179C170 182 175 184 180 184C185 184 190 182 196 179C213 171 227 145 227 116C227 84 209 62 180 62Z"
                      fill={`url(#holo-body-${avatarName})`}
                      fillOpacity="0.28"
                      stroke={`url(#holo-rim-${avatarName})`}
                      strokeWidth="1.5"
                    />
                    {/* Refined facial plane contour lines (subtle biometric mesh) */}
                    <path
                      d="M148 112C158 106 170 104 180 104C190 104 202 106 212 112"
                      stroke="#e0f2fe"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    <path
                      d="M156 136C164 140 172 142 180 142C188 142 196 140 204 136"
                      stroke="var(--avatar-accent)"
                      strokeOpacity="0.45"
                      strokeWidth="1"
                    />
                    {/* Directional gaze focus indicator */}
                    <circle cx="163" cy="121" r="2.2" fill="#e0f2fe" fillOpacity="0.72" />
                    <circle cx="195" cy="121" r="2.2" fill="#e0f2fe" fillOpacity="0.72" />
                    {/* Neck */}
                    <path
                      d="M161 177V206C161 214 169 220 180 220C191 220 199 214 199 206V177"
                      fill={`url(#holo-body-${avatarName})`}
                      fillOpacity="0.22"
                      stroke={`url(#holo-rim-${avatarName})`}
                      strokeWidth="1.2"
                    />
                  </g>

                  {/* Executive blazer shoulders & torso (breathing motion group) */}
                  <g className="rts-avatar-hologram__torso">
                    <path
                      d="M159 205L114 222C93 230 78 249 74 273L58 398H302L286 273C282 249 267 230 246 222L201 205"
                      fill={`url(#holo-body-${avatarName})`}
                      fillOpacity="0.24"
                      stroke={`url(#holo-rim-${avatarName})`}
                      strokeWidth="1.5"
                    />
                    {/* Tailored lapel lines */}
                    <path
                      d="M157 207L180 278L203 207"
                      stroke="#f8fafc"
                      strokeOpacity="0.5"
                      strokeWidth="1.2"
                    />
                    <path
                      d="M142 214L168 290M218 214L192 290"
                      stroke="var(--avatar-accent)"
                      strokeOpacity="0.4"
                      strokeWidth="1"
                    />
                  </g>

                  {/* Subtle presentation gesture arc (toward content on the left) */}
                  <g className="rts-avatar-hologram__gesture">
                    <path
                      d="M96 306C76 296 64 282 58 264"
                      stroke="var(--avatar-accent)"
                      strokeOpacity="0.6"
                      strokeWidth="1.4"
                      strokeLinecap="round"
                    />
                    <circle
                      cx="56"
                      cy="260"
                      r="5"
                      fill="var(--avatar-accent)"
                      fillOpacity="0.28"
                      stroke="#e0f2fe"
                      strokeOpacity="0.7"
                      strokeWidth="1"
                    />
                    <circle
                      cx="56"
                      cy="260"
                      r="13"
                      stroke="var(--avatar-accent)"
                      strokeOpacity="0.25"
                      strokeWidth="1"
                    />
                  </g>
                </svg>

                {/* Specialist Emblem Badge */}
                <div className="rts-avatar-hologram__emblem" aria-hidden="true">
                  <span className="rts-avatar-hologram__initials">{initials}</span>
                  <ServiceIcon iconKey={iconKey} className="rts-avatar-hologram__icon" />
                </div>
              </div>
            )}
          </div>

          {/* Bottom glass identity plate + optional holographic metrics */}
          <div className="rts-avatar-plate">
            <div className="rts-avatar-plate__identity">
              <span className="rts-avatar-plate__name">{avatarName}</span>
              <span className="rts-avatar-plate__title">{avatarTitle}</span>
            </div>

            {/* Metrics kept off the name plate so the specialist name stays fully visible. */}
          </div>
        </div>
      </div>
    </div>
  );
}
