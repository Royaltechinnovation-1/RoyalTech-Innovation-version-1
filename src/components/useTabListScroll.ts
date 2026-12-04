"use client";

import { useEffect, type RefObject } from "react";

export function useTabListScroll(
  ref: RefObject<HTMLElement | null>,
  activeIndex: number,
) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const onWheel = (event: WheelEvent) => {
      if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return;
      if (el.scrollWidth <= el.clientWidth) return;
      const atStart = el.scrollLeft <= 0 && event.deltaY < 0;
      const atEnd =
        el.scrollLeft + el.clientWidth >= el.scrollWidth - 1 &&
        event.deltaY > 0;
      if (atStart || atEnd) return;
      event.preventDefault();
      el.scrollLeft += event.deltaY;
    };

    let pointerActive = false;
    let dragging = false;
    let moved = false;
    let activePointer: number | null = null;
    let startX = 0;
    let startY = 0;
    let startScrollLeft = 0;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "touch" || event.button !== 0) return;
      if (el.scrollWidth <= el.clientWidth) return;
      pointerActive = true;
      dragging = false;
      moved = false;
      activePointer = event.pointerId;
      startX = event.clientX;
      startY = event.clientY;
      startScrollLeft = el.scrollLeft;
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!pointerActive || event.pointerId !== activePointer) return;
      const deltaX = event.clientX - startX;
      const deltaY = event.clientY - startY;
      if (!dragging) {
        if (Math.abs(deltaX) <= 8 || Math.abs(deltaX) <= Math.abs(deltaY)) {
          return;
        }
        dragging = true;
        moved = true;
        el.classList.add("is-dragging");
      }
      el.scrollLeft = startScrollLeft - deltaX;
      event.preventDefault();
    };

    const endDrag = (event: PointerEvent) => {
      if (!pointerActive || event.pointerId !== activePointer) return;
      pointerActive = false;
      dragging = false;
      activePointer = null;
      el.classList.remove("is-dragging");
    };

    const onClickCapture = (event: MouseEvent) => {
      if (!moved) return;
      moved = false;
      event.preventDefault();
      event.stopPropagation();
    };

    const updateScrollable = () => {
      el.classList.toggle("is-scrollable", el.scrollWidth > el.clientWidth + 1);
    };
    updateScrollable();
    const resizeObserver = new ResizeObserver(updateScrollable);
    resizeObserver.observe(el);

    el.addEventListener("wheel", onWheel, { passive: false });
    el.addEventListener("pointerdown", onPointerDown);
    el.addEventListener("click", onClickCapture, true);
    window.addEventListener("pointermove", onPointerMove, { passive: false });
    window.addEventListener("pointerup", endDrag);
    window.addEventListener("pointercancel", endDrag);
    return () => {
      resizeObserver.disconnect();
      el.removeEventListener("wheel", onWheel);
      el.removeEventListener("pointerdown", onPointerDown);
      el.removeEventListener("click", onClickCapture, true);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", endDrag);
      window.removeEventListener("pointercancel", endDrag);
    };
  }, [ref]);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const tab = el.querySelectorAll<HTMLElement>('[role="tab"]')[activeIndex];
    if (!tab) return;

    const listRect = el.getBoundingClientRect();
    const tabRect = tab.getBoundingClientRect();
    const smooth = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (tabRect.left < listRect.left) {
      el.scrollBy({
        left: tabRect.left - listRect.left - 8,
        behavior: smooth ? "smooth" : "auto",
      });
    } else if (tabRect.right > listRect.right) {
      el.scrollBy({
        left: tabRect.right - listRect.right + 8,
        behavior: smooth ? "smooth" : "auto",
      });
    }
  }, [ref, activeIndex]);
}
