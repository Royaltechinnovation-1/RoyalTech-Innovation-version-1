"use client";

import { SERVICES_BG_VIDEO_URL } from "@/data/services-ai-showcase";
import { useLiteMedia } from "@/hooks/useLiteMedia";
import { useEffect, useRef, useState } from "react";

interface BackgroundVideoProps {
  /** Active accent color that subtly shifts the ambient lighting wash. */
  accentHex?: string;
}

/**
 * Full-page fixed cinematic background video.
 * Mounted once at the top level of the Services showcase so playback remains
 * completely continuous across scroll transitions and never restarts.
 * Skipped on mobile / Save-Data — CSS fallback only (mobile Performance).
 */
export default function BackgroundVideo({
  accentHex = "#38bdf8",
}: BackgroundVideoProps) {
  const lite = useLiteMedia();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [videoFailed, setVideoFailed] = useState(false);
  const [shouldLoad, setShouldLoad] = useState(false);

  // Defer background media until after first paint / idle (Performance).
  useEffect(() => {
    if (lite) return;
    let cancelled = false;
    const start = () => {
      if (!cancelled) setShouldLoad(true);
    };

    let idleId: number | undefined;
    let timeoutId: number | undefined;

    // Use typeof — `"requestIdleCallback" in window` narrows window to `never` in else.
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(start, { timeout: 1800 });
    } else {
      timeoutId = window.setTimeout(start, 400);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [lite]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el || videoFailed || !shouldLoad || lite) return;
    el.muted = true;
    const playPromise = el.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {
        setVideoFailed(true);
      });
    }
  }, [videoFailed, shouldLoad, lite]);

  return (
    <div
      className="rts-ai-bg"
      aria-hidden="true"
      style={{ ["--rts-bg-accent" as string]: accentHex }}
    >
      <div className="rts-ai-bg__fallback" />

      {!lite && !videoFailed && shouldLoad && (
        <video
          ref={videoRef}
          className="rts-ai-bg__video"
          src={SERVICES_BG_VIDEO_URL}
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          onError={() => setVideoFailed(true)}
        />
      )}

      <div className="rts-ai-bg__overlay" />
      <div className="rts-ai-bg__lighting" />
      <div className="rts-ai-bg__grid" />
    </div>
  );
}
