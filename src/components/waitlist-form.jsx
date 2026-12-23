"use client";
import { useRef, useState } from "react";
import { CONFIG } from "@/content/config";
import { submitWaitlist } from "@/lib/waitlist";
import { trackEvent } from "@/lib/analytics";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CONFETTI_COLORS = [
  "#b6f36a",
  "#c8fa88",
  "#f4b740",
  "#2f8f4e",
  "#12332a",
  "#e6fad0",
];

function launchConfetti(originEl) {
  if (
    typeof window === "undefined" ||
    window.matchMedia?.("(prefers-reduced-motion: reduce)").matches
  ) {
    return;
  }

  const canvas = document.createElement("canvas");
  canvas.setAttribute("aria-hidden", "true");
  Object.assign(canvas.style, {
    position: "fixed",
    inset: "0",
    width: "100vw",
    height: "100vh",
    pointerEvents: "none",
    zIndex: "60",
  });
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  ctx.scale(dpr, dpr);
  document.body.appendChild(canvas);

  const rect = originEl?.getBoundingClientRect();
  const originX = rect ? rect.left + rect.width / 2 : window.innerWidth / 2;
  const originY = rect ? rect.top + rect.height / 2 : window.innerHeight * 0.6;

  const pieces = Array.from({ length: 72 }, (_, i) => {
    const angle = (Math.random() - 0.5) * Math.PI * 0.9 - Math.PI / 2;
    const speed = 5 + Math.random() * 8.5;
    return {
      x: originX + (Math.random() - 0.5) * 48,
      y: originY,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed - Math.random() * 2,
      w: 5 + Math.random() * 5,
      h: 7 + Math.random() * 6,
      rot: Math.random() * Math.PI * 2,
      vrot: (Math.random() - 0.5) * 0.28,
      color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
      round: i % 4 === 0,
    };
  });

  const start = performance.now();
  const duration = 1800;

  function frame(now) {
    const t = now - start;
    if (t >= duration) {
      canvas.remove();
      return;
    }
    ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
    const fade = t > duration * 0.62 ? 1 - (t - duration * 0.62) / (duration * 0.38) : 1;

    for (const p of pieces) {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.24; // gravity
      p.vx *= 0.988; // air drag
      p.rot += p.vrot;

      ctx.save();
      ctx.globalAlpha = Math.max(0, fade);
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rot);
      ctx.fillStyle = p.color;
      if (p.round) {
        ctx.beginPath();
        ctx.arc(0, 0, p.w * 0.5, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h * Math.cos(p.rot * 0.7));
      }
      ctx.restore();
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

export function WaitlistForm({ idPrefix = "waitlist", inputId }) {
  const endpoint = CONFIG.waitlistEndpoint;
  const [email, setEmail] = useState("");
  const [earlyTest, setEarlyTest] = useState(false);
  const [honeypot, setHoneypot] = useState("");
  const [status, setStatus] = useState("idle"); // idle | loading | success | error
  const [error, setError] = useState("");
  const lastSubmitRef = useRef(0);
  const successRef = useRef(null);

  if (!endpoint) return null;

  const fieldId = inputId || `${idPrefix}-email`;

  async function onSubmit(e) {
    e.preventDefault();
    if (honeypot) return; // silently ignore bots

    const clean = email.trim();
    if (!EMAIL_RE.test(clean)) {
      setError("Enter a valid email address.");
      setStatus("error");
      return;
    }

    const now = Date.now();
    if (now - lastSubmitRef.current < 10000) {
      setError("Too many tries. Please wait a minute.");
      setStatus("error");
      return;
    }

    lastSubmitRef.current = now;
    setError("");
    setStatus("loading");

    const res = await submitWaitlist({ email: clean, earlyTest, endpoint });
    if (res.ok) {
      setStatus("success");
      trackEvent("waitlist_submit");
      requestAnimationFrame(() => {
        successRef.current?.focus();
        launchConfetti(successRef.current);
      });
    } else {
      setStatus("error");
      setError(res.error);
    }
  }

  if (status === "success") {
    return (
      <div className="waitlist-card">
        <p
          ref={successRef}
          role="status"
          tabIndex={-1}
          className="waitlist-success"
        >
          You’re on the list. We’ll email you once when Kharcha 1.0 is out.
        </p>
      </div>
    );
  }

  return (
    <div className="waitlist-card">
      <h3>Get notified when Kharcha 1.0 launches</h3>
      <p className="waitlist-sub">
        We’ll email you once. No newsletter, no spam. Unsubscribe any time by
        replying.
      </p>
      <form
        action={endpoint}
        method="POST"
        className="waitlist-form"
        onSubmit={onSubmit}
        noValidate
      >
        <input
          type="text"
          name="_gotcha"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
          className="waitlist-hp"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
        <input
          type="hidden"
          name="_subject"
          value="Kharcha 1.0 Waitlist Signup"
        />
        <div className="waitlist-row">
          <label htmlFor={fieldId} className="sr-only">
            Email address
          </label>
          <input
            id={fieldId}
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status === "error") {
                setError("");
                setStatus("idle");
              }
            }}
          />
          <button
            type="submit"
            className="btn primary"
            disabled={status === "loading"}
          >
            {status === "loading" ? "Saving..." : "Notify me"}
          </button>
        </div>

        <label className="waitlist-check">
          <input
            type="checkbox"
            name="early_test"
            checked={earlyTest}
            onChange={(e) => setEarlyTest(e.target.checked)}
          />
          <span>Invite me to test early builds</span>
        </label>

        {status === "error" && error && (
          <p role="alert" className="waitlist-error">
            {error}
          </p>
        )}

        <p className="waitlist-consent">
          By joining you agree that we may email you about the Kharcha launch.
          You must be 18 or older.{" "}
          <a href="/privacy#website">Privacy Policy</a>
        </p>
      </form>
    </div>
  );
}
