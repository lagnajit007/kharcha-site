"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function SmoothScrollProvider() {
  const path = usePathname();
  useEffect(() => {
    let dead = false,
      started = false,
      idleId,
      rafId,
      timerId,
      cleanup;
    const events = ["wheel", "scroll", "touchstart", "keydown", "pointerdown"];
    function detach() {
      events.forEach((event) => window.removeEventListener(event, activate));
      if (idleId !== undefined && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleId);
      }
      if (rafId !== undefined) {
        window.cancelAnimationFrame(rafId);
      }
      if (timerId !== undefined) {
        window.clearTimeout(timerId);
      }
    }
    function start() {
      if (dead || started) return;
      started = true;
      detach();
      import("@/lib/motion").then((m) => {
        if (!dead) cleanup = m.setup();
      });
    }
    function activate() {
      start();
    }
    if (location.hash || scrollY) {
      start();
    } else {
      events.forEach((event) =>
        window.addEventListener(event, activate, { passive: true }),
      );
      if (typeof window.requestIdleCallback === "function") {
        idleId = window.requestIdleCallback(() => start(), { timeout: 600 });
      } else {
        rafId = window.requestAnimationFrame(() => {
          if (!dead && !started) {
            timerId = window.setTimeout(start, 120);
          }
        });
      }
    }
    return () => {
      dead = true;
      detach();
      cleanup?.();
    };
  }, [path]);
  return null;
}
