"use client";
import { useRef } from "react";
export function GalleryTrack({ children }) {
  const start = useRef(null);
  return (
    <div
      className="gallery"
      role="region"
      aria-label="Kharcha screenshots"
      tabIndex={0}
      onPointerDown={(e) => {
        if (e.pointerType !== "mouse" || e.button !== 0) return;
        const el = e.currentTarget;
        el.setPointerCapture(e.pointerId);
        start.current = { x: e.clientX, offset: el.scrollLeft };
        el.style.scrollSnapType = "none";
      }}
      onPointerMove={(e) => {
        if (start.current && e.currentTarget.hasPointerCapture(e.pointerId))
          e.currentTarget.scrollLeft =
            start.current.offset + start.current.x - e.clientX;
      }}
      onLostPointerCapture={(e) => {
        start.current = null;
        e.currentTarget.style.removeProperty("scroll-snap-type");
      }}
    >
      {children}
    </div>
  );
}
