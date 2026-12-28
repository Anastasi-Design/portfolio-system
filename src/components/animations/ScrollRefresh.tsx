"use client";

import { gsap, ScrollTrigger, useGSAP } from "@/lib/gsap";

/**
 * Перераховує, де починаються появи, коли змінилась висота сторінки: перехід на іншу сторінку,
 * завантажені шрифти, повідомлення форми. Без цього футер (він у layout) чекав би на старому місці.
 */
export function ScrollRefresh() {
  useGSAP(() => {
    const refresh = gsap.delayedCall(0.1, () => ScrollTrigger.refresh(true)).pause();
    const observer = new ResizeObserver(() => refresh.restart(true));
    observer.observe(document.body);
    return () => observer.disconnect();
  });

  return null;
}
