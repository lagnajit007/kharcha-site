"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
export default function SmoothScrollProvider() {
  const path = usePathname();
  useEffect(() => {
    let dead = false,
      cleanup;
    const start = () =>
      import("@/lib/motion").then((m) => {
        if (!dead) cleanup = m.setup();
      });
    const events = ["wheel", "scroll", "touchstart", "keydown", "pointerdown"];
    function detach() {
      events.forEach((event) => window.removeEventListener(event, activate));
    }
    function activate() {
      detach();
      start();
    }
    if (location.hash || scrollY) activate();
    else
      events.forEach((event) =>
        window.addEventListener(event, activate, { passive: true }),
      );
    return () => {
      dead = true;
      detach();
      cleanup?.();
    };
  }, [path]);
  return null;
}
