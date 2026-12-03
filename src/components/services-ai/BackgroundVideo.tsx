"use client";

import { SERVICES_BG_VIDEO_URL } from "@/data/services-ai-showcase";
import { useEffect, useRef, useState } from "react";

interface BackgroundVideoProps {
  /** Active accent color that subtly shifts the ambient lighting wash. */
  accentHex?: string;
}

/**
 * Full-page fixed cinematic background video.
 * Mounted once at the top level of the Services showcase so playback remains
 * completely continuous across scroll transitions and never restarts.
 */
export default function BackgroundVideo({
  accentHex = "#38bdf8",
}: BackgroundVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReducedMotion(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || videoFailed) return;
    if (reducedMotion) {
      el.pause();
      return;
    }
    el.muted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        // Autoplay blocked on strict mobile power-saving mode: keep graceful fallback visible.
        setVideoFailed(true);
      });
    }
  }, [reducedMotion, videoFailed]);

  return (
    <div
      className="rts-ai-bg"
      aria-hidden="true"
      style={{ ["--rts-bg-accent" as string]: accentHex }}
    >
      {/* Graceful fallback backdrop: deep navy atmospheric mesh & subtle horizon grid */}
      <div className="rts-ai-bg__fallback" />

      {!videoFailed && !reducedMotion && (
        <video
          ref={videoRef}
          className="rts-ai-bg__video"
          src={SERVICES_BG_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          disablePictureInPicture
          onError={() => setVideoFailed(true)}
        />
      )}

      {/* Dark navy/black readability veil + subtle electric blue cinematic lighting */}
      <div className="rts-ai-bg__overlay" />
      <div className="rts-ai-bg__lighting" />
      <div className="rts-ai-bg__grid" />
    </div>
  );
}
