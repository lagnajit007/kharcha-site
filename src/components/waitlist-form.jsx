"use client";
import { useRef, useState } from "react";
import { CONFIG } from "@/content/config";
import { submitWaitlist } from "@/lib/waitlist";
import { trackEvent } from "@/lib/analytics";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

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
      requestAnimationFrame(() => successRef.current?.focus());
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
