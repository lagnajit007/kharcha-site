"use client";
import { useEffect, useRef, useState } from "react";
import "./frames.css";
const labels = {
  A: "₹20 at Sharma Tea Stall becomes Chai × 1",
  B: "Payment capture, tagging and item breakdown",
  C1: "Suggested items for three payments",
  C2: "Goal reaches 80% of the monthly limit",
  C3: "₹600 dinner split into three shares",
  D: "UPI/4821/SHARMA TEA ST · ₹20 → Chai × 1",
};
export function Demo({ name, step, inHero = false }) {
  const ref = useRef(null),
    [Scenes, load] = useState(null),
    [play, replay] = useState(0);
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          observer.disconnect();
          import("./scenes").then((m) => load(() => m.default));
        }
      },
      { rootMargin: "250px" },
    );
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);
  const isReplayCard = name === "C1" || name === "C3";
  const Tag = isReplayCard ? "button" : "div";
  return (
    <Tag
      className={"demo demo-" + name}
      ref={ref}
      role={isReplayCard || name === "C2" ? undefined : "img"}
      aria-label={(isReplayCard ? "Replay demo. " : "") + labels[name]}
      {...(isReplayCard
        ? {
            onClick: () => replay((p) => p + 1),
            onPointerEnter: (e) => {
              if (e.pointerType === "mouse") replay((p) => p + 1);
            },
          }
        : {})}
    >
      {Scenes ? (
        <Scenes key={play} name={name} step={step} inHero={inHero} />
      ) : (
        <div className="still">{labels[name]}</div>
      )}
    </Tag>
  );
}
