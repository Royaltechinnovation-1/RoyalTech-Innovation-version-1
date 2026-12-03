"use client";

import { useLiteMedia } from "@/hooks/useLiteMedia";
import { useEffect, useRef, useState } from "react";

/** Full-screen background video: 4K (3840×2160) H.264 — desktop only. */
const BG_VIDEO_URL = "/portfolio/video/background-4k.mp4";

/**
 * One fixed, full-viewport video that lives behind every section.
 * On mobile / Save-Data we keep the poster only (35MB 4K would destroy Performance).
 */
export default function VideoBackground() {
  const lite = useLiteMedia();
  const ref = useRef<HTMLVideoElement>(null);
  const [src, setSrc] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (lite) {
      setSrc(undefined);
      return;
    }
    let cancelled = false;
    const arm = () => {
      if (!cancelled) setSrc(BG_VIDEO_URL);
    };

    let idleId: number | undefined;
    let timeoutId: number | undefined;

    // Use typeof — `"requestIdleCallback" in window` narrows window to `never` in else.
    if (typeof window.requestIdleCallback === "function") {
      idleId = window.requestIdleCallback(arm, { timeout: 2000 });
    } else {
      timeoutId = window.setTimeout(arm, 500);
    }

    return () => {
      cancelled = true;
      if (idleId !== undefined) window.cancelIdleCallback(idleId);
      if (timeoutId !== undefined) window.clearTimeout(timeoutId);
    };
  }, [lite]);

  useEffect(() => {
    const video = ref.current;
    if (!video || !src) return;

    video.muted = true;
    video.defaultMuted = true;

    const tryPlay = () => {
      if (video.paused) video.play().catch(() => {});
    };
    tryPlay();

    const events: (keyof WindowEventMap)[] = [
      "pointerdown",
      "touchstart",
      "keydown",
      "scroll",
      "wheel",
    ];
    events.forEach((e) =>
      window.addEventListener(e, tryPlay, { passive: true, once: true }),
    );
    const onVisible = () => document.visibilityState === "visible" && tryPlay();
    document.addEventListener("visibilitychange", onVisible);
    video.addEventListener("pause", onVisible);

    return () => {
      events.forEach((e) => window.removeEventListener(e, tryPlay));
      document.removeEventListener("visibilitychange", onVisible);
      video.removeEventListener("pause", onVisible);
      video.pause();
    };
  }, [src]);

  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 h-full w-full overflow-hidden bg-ink"
    >
      {/* Poster always paints first so mobile LCP isn't a black void */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/portfolio/video/poster.jpg"
        alt="RoyalTech Innovation portfolio cinematic background"
        className="fixed inset-0 h-full w-full object-cover"
        fetchPriority="high"
        decoding="async"
      />
      {!lite && (
        <video
          ref={ref}
          className="fixed inset-0 h-full w-full object-cover"
          style={{
            position: "fixed",
            inset: 0,
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
          src={src}
          poster="/portfolio/video/poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="none"
          disablePictureInPicture
          disableRemotePlayback
          data-bg-video
        />
      )}

      <div
        className="fixed inset-0"
        style={{ background: "rgba(2, 6, 23, 0.14)" }}
      />
      <div
        className="fixed inset-0 md:hidden"
        style={{ background: "rgba(2, 6, 23, 0.14)" }}
      />
      <div
        className="fixed inset-0 hidden md:block"
        style={{
          background:
            "linear-gradient(90deg, rgba(2,6,23,0.55) 0%, rgba(2,6,23,0.22) 40%, rgba(2,6,23,0) 70%)",
        }}
      />
      <div
        data-depth-overlay
        className="fixed inset-0 opacity-0"
        style={{ background: "rgba(2, 6, 23, 0.14)" }}
      />
      <div
        className="fixed inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 45%, transparent 55%, rgba(2,6,23,0.4) 100%)",
        }}
      />
      <div
        className="fixed inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(2,6,23,0.4) 0%, transparent 14%, transparent 85%, rgba(2,6,23,0.4) 100%)",
        }}
      />
    </div>
  );
}
