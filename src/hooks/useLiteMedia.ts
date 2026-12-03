"use client";

import { useEffect, useState } from "react";

type NetworkConnection = {
  saveData?: boolean;
  effectiveType?: string;
  addEventListener?: (type: string, listener: () => void) => void;
  removeEventListener?: (type: string, listener: () => void) => void;
};

/**
 * True on narrow viewports, Save-Data, or reduced-motion — skip autoplay video
 * and other expensive media that tanks mobile Lighthouse Performance.
 */
export function useLiteMedia(): boolean {
  const [lite, setLite] = useState(true);

  useEffect(() => {
    const mqWidth = window.matchMedia("(max-width: 768px)");
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: NetworkConnection })
      .connection;

    const update = () => {
      const slowNet =
        connection?.saveData === true ||
        connection?.effectiveType === "slow-2g" ||
        connection?.effectiveType === "2g";
      setLite(mqWidth.matches || mqMotion.matches || Boolean(slowNet));
    };

    update();
    mqWidth.addEventListener("change", update);
    mqMotion.addEventListener("change", update);
    connection?.addEventListener?.("change", update);
    return () => {
      mqWidth.removeEventListener("change", update);
      mqMotion.removeEventListener("change", update);
      connection?.removeEventListener?.("change", update);
    };
  }, []);

  return lite;
}
