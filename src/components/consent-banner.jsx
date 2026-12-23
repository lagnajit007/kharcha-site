"use client";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { CONFIG } from "@/content/config";
import { loadGA, disableGA, pageView, trackEvent } from "@/lib/analytics";

const STORAGE_KEY = "kharcha_consent_v1";
const TWELVE_MONTHS_MS = 365 * 24 * 60 * 60 * 1000;

function readConsent() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (typeof parsed?.analytics !== "boolean" || !parsed?.at) return null;
    const age = Date.now() - Date.parse(parsed.at);
    if (!Number.isFinite(age) || age > TWELVE_MONTHS_MS) return null;
    return parsed;
  } catch {
    // Private browsing / blocked localStorage -> treat as not consented.
    return null;
  }
}

function writeConsent(analytics) {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ analytics: Boolean(analytics), at: new Date().toISOString() }),
    );
  } catch {}
}

export function openConsentBanner() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent("kharcha:open-consent"));
  }
}

export function CookieSettingsButton() {
  if (!CONFIG.gaId) return null;
  return (
    <button
      type="button"
      className="cookie-settings-link"
      onClick={openConsentBanner}
    >
      Cookie settings
    </button>
  );
}

export function ConsentBanner() {
  const gaId = CONFIG.gaId;
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!gaId) return;
    const stored = readConsent();
    if (stored?.analytics === true) {
      loadGA(gaId);
      return;
    }
    if (stored?.analytics === false) {
      disableGA(gaId);
      return;
    }
    const id = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(id);
  }, [gaId]);

  useEffect(() => {
    if (!gaId) return;
    const handler = () => setOpen(true);
    window.addEventListener("kharcha:open-consent", handler);
    return () => window.removeEventListener("kharcha:open-consent", handler);
  }, [gaId]);

  useEffect(() => {
    if (!gaId) return;
    const stored = readConsent();
    if (stored?.analytics === true) {
      pageView(pathname || "/");
      if (pathname === "/install/" || pathname === "/install") {
        trackEvent("install_guide_view");
      }
    }
  }, [gaId, pathname]);

  if (!gaId || !open) return null;

  function handleAccept() {
    writeConsent(true);
    setOpen(false);
    loadGA(gaId);
    pageView(pathname || "/");
  }

  function handleDecline() {
    writeConsent(false);
    disableGA(gaId);
    setOpen(false);
  }

  return (
    <div
      className="consent-card"
      role="region"
      aria-label="Cookie consent"
    >
      <p>
        We’d like to use Google Analytics cookies to understand how visitors use
        this site. Nothing is tracked unless you accept.{" "}
        <a href="/privacy#website">Privacy Policy</a>
      </p>
      <div className="consent-actions">
        <button type="button" className="btn primary" onClick={handleAccept}>
          Accept
        </button>
        <button type="button" className="btn secondary consent-decline" onClick={handleDecline}>
          Decline
        </button>
      </div>
    </div>
  );
}
