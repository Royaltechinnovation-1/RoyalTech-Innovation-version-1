"use client";

import { useEffect, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Lenis from "lenis";

gsap.registerPlugin(ScrollTrigger);

/**
 * Smooth scrolling (Lenis, driven by GSAP's ticker), scroll-triggered reveals,
 * and the same guided tour as the portfolio page: the page scrolls itself,
 * and any scroll, tap, key, or the "Take control" button hands it back.
 */
export default function SmoothScroll() {
  const [touring, setTouring] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    const fine = window.matchMedia(
      "(hover: hover) and (pointer: fine)",
    ).matches;
    const mobile = window.matchMedia("(max-width: 768px)").matches;
    // Lenis + GSAP ticker + auto-tour thrash mobile main-thread / battery.
    const liteMotion = reduce || mobile;

    /* Cursor spotlight on glass panels */
    const onPointer = (e: PointerEvent) => {
      const t = (e.target as HTMLElement | null)?.closest<HTMLElement>(
        ".glass",
      );
      if (!t || !fine) return;
      const r = t.getBoundingClientRect();
      t.style.setProperty("--mx", `${e.clientX - r.left}px`);
      t.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    window.addEventListener("pointermove", onPointer, { passive: true });

    let lenis: Lenis | null = null;
    const tick = (time: number) => lenis?.raf(time * 1000);
    if (!liteMotion) {
      lenis = new Lenis({
        duration: 1.2,
        smoothWheel: true,
        touchMultiplier: 1.4,
      });
      lenis.on("scroll", ScrollTrigger.update);
      gsap.ticker.add(tick);
      gsap.ticker.lagSmoothing(0);
    }

    const ctx = gsap.context(() => {
      if (liteMotion) {
        gsap.set("[data-reveal], [data-stagger] > *", { opacity: 1 });
        return;
      }

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 1.1,
            ease: "power3.out",
            delay: parseFloat(el.dataset.delay || "0"),
            scrollTrigger: {
              trigger: el,
              start: "top 92%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>("[data-stagger]").forEach((group) => {
        gsap.fromTo(
          group.children,
          { opacity: 0, y: 60, scale: 0.97 },
          {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 1,
            ease: "power3.out",
            stagger: 0.12,
            scrollTrigger: {
              trigger: group,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          },
        );
      });
    });

    /* In-page anchors glide through Lenis */
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement | null)?.closest<HTMLAnchorElement>(
        'a[href^="#"]',
      );
      const href = a?.getAttribute("href");
      if (!lenis || !a || !href || href.length < 2) return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      lenis.scrollTo(target as HTMLElement, { duration: 1.6 });
    };
    document.addEventListener("click", onClick);

    /* Guided tour. The hero is not a stop, so the first move lands on About Us.
       Anything the visitor does ends it and leaves the page exactly where it is. */
    const timers: number[] = [];
    let tourActive = false;
    const sleep = (ms: number) =>
      new Promise<void>((res) => {
        timers.push(window.setTimeout(res, ms));
      });
    const stopTour = () => {
      if (!tourActive) return;
      tourActive = false;
      timers.forEach((t) => window.clearTimeout(t));
      timers.length = 0;
      if (lenis) lenis.scrollTo(lenis.scroll, { immediate: true });
      setTouring(false);
    };
    const easeInOut = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    const stops = Array.from(
      document.querySelectorAll<HTMLElement>(".rt-home [data-tour]"),
    );
    /* Clear of the fixed header, then a pause long enough to read what is on screen. */
    const headerClear = 132;
    const readPause = 2000;
    const scrollToY = (y: number) =>
      new Promise<void>((resolve) => {
        if (!lenis || !tourActive) {
          resolve();
          return;
        }
        const max = Math.max(
          0,
          document.documentElement.scrollHeight - window.innerHeight,
        );
        const target = Math.max(0, Math.min(y, max));
        if (Math.abs(target - lenis.scroll) < 12) {
          resolve();
          return;
        }
        lenis.scrollTo(target, {
          duration: 1.5,
          easing: easeInOut,
          onComplete: () => resolve(),
        });
      });
    /* Bring anything the reveal animation has not shown yet into view. */
    const revealNow = (root: ParentNode) => {
      root
        .querySelectorAll<HTMLElement>("[data-reveal], [data-stagger] > *")
        .forEach((node) => {
          gsap.to(node, {
            opacity: 1,
            y: 0,
            scale: 1,
            duration: 0.45,
            overwrite: "auto",
          });
        });
    };
    /* Step down a tall section so the part below the fold is on screen too. */
    const walkSection = async (el: HTMLElement, pause = readPause) => {
      revealNow(el);
      const start = Math.max(
        0,
        el.getBoundingClientRect().top + window.scrollY - headerClear,
      );
      const end = Math.max(
        start,
        el.getBoundingClientRect().bottom +
          window.scrollY -
          window.innerHeight +
          48,
      );
      const step = Math.max(240, Math.round(window.innerHeight * 0.55));
      for (let y = start; y < end - 20; y += step) {
        if (!tourActive) return;
        await scrollToY(y);
        if (!tourActive) return;
        await sleep(pause);
      }
      if (!tourActive) return;
      await scrollToY(end);
      if (!tourActive) return;
      await sleep(pause);
    };
    /* Open one FAQ at a time and hold on its answer before moving to the next. */
    const walkFaq = async (el: HTMLElement) => {
      revealNow(el);
      const items = Array.from(el.querySelectorAll("details"));
      await scrollToY(
        Math.max(
          0,
          el.getBoundingClientRect().top + window.scrollY - headerClear,
        ),
      );
      if (!tourActive) return;
      await sleep(1600);
      for (const item of items) {
        if (!tourActive) return;
        items.forEach((entry) => {
          entry.open = entry === item;
        });
        await sleep(80);
        /* A long answer is taller than the screen, so step through that item too. */
        await walkSection(item, 2400);
      }
      if (!tourActive) return;
      await scrollToY(
        Math.max(
          0,
          el.getBoundingClientRect().bottom +
            window.scrollY -
            window.innerHeight +
            32,
        ),
      );
      if (!tourActive) return;
      await sleep(readPause);
    };
    const runTour = async () => {
      await sleep(2600);
      if (!tourActive || !lenis) return;
      for (const el of stops) {
        if (!tourActive) return;
        if (el.id === "faq") await walkFaq(el);
        else if (el.id === "reviews") await walkSection(el, 6500);
        else await walkSection(el);
      }
      if (!tourActive || !lenis) return;
      const footer = document.querySelector(".site-footer");
      if (footer) {
        await scrollToY(
          Math.max(
            0,
            footer.getBoundingClientRect().top + window.scrollY - headerClear,
          ),
        );
        if (!tourActive) return;
        await sleep(readPause);
      }
      stopTour();
    };
    const interruptEvents = [
      "wheel",
      "touchstart",
      "keydown",
      "pointerdown",
    ] as const;
    const onInterrupt = (event: Event) => {
      if (event.type === "wheel") {
        const wheel = event as WheelEvent;
        if (Math.abs(wheel.deltaY) < 2 && Math.abs(wheel.deltaX) < 2) return;
      }
      stopTour();
    };
    interruptEvents.forEach((ev) =>
      window.addEventListener(ev, onInterrupt, { passive: true }),
    );
    window.addEventListener("tour:stop", stopTour);
    if (
      !liteMotion &&
      lenis &&
      stops.length &&
      window.scrollY < 40 &&
      !window.location.hash
    ) {
      tourActive = true;
      setTouring(true);
      void runTour();
    }

    return () => {
      tourActive = false;
      timers.forEach((t) => window.clearTimeout(t));
      interruptEvents.forEach((ev) =>
        window.removeEventListener(ev, onInterrupt),
      );
      window.removeEventListener("tour:stop", stopTour);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("click", onClick);
      ctx.revert();
      gsap.ticker.remove(tick);
      lenis?.destroy();
    };
  }, []);

  if (!touring) return null;

  return (
    <div className="home-tour" role="status">
      <span className="home-tour-dot" aria-hidden />
      Guided tour
      <button
        type="button"
        onClick={() => window.dispatchEvent(new Event("tour:stop"))}
      >
        Take control
      </button>
    </div>
  );
}
