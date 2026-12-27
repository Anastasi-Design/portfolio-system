"use client";

import { useEffect } from "react";

/**
 * Записує висоту шапки (#header) у CSS-змінну --header-height на <html>.
 * Шапка лежить у layout, окремо від сторінки, а перший екран сторінки
 * займає висоту екрана мінус шапку (клас min-h-first-screen у globals.css).
 */
export function HeaderHeight() {
  useEffect(() => {
    const header = document.getElementById("header");
    if (!header) return;
    const root = document.documentElement;
    const observer = new ResizeObserver(() => {
      root.style.setProperty("--header-height", `${header.offsetHeight}px`);
    });
    observer.observe(header);
    return () => {
      observer.disconnect();
      root.style.removeProperty("--header-height");
    };
  }, []);

  return null;
}
