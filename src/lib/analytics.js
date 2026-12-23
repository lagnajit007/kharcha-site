export function loadGA(id) {
  if (typeof window === "undefined" || !id || window.__gaLoaded) return;
  window.__gaLoaded = true;
  window[`ga-disable-${id}`] = false;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function () {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", id, {
    send_page_view: false,
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${id}`;
  document.head.appendChild(s);
}

export function disableGA(id) {
  if (typeof window === "undefined") return;
  if (id) window[`ga-disable-${id}`] = true;
  try {
    document.cookie.split(";").forEach((c) => {
      const n = c.split("=")[0].trim();
      if (n === "_ga" || n.startsWith("_ga_")) {
        document.cookie = `${n}=; Max-Age=0; path=/`;
        document.cookie = `${n}=; Max-Age=0; path=/; domain=${location.hostname}`;
      }
    });
  } catch {}
}

export function pageView(path) {
  if (typeof window !== "undefined" && window.gtag) {
    window.gtag("event", "page_view", { page_path: path });
  }
}

const ALLOWED_EVENTS = new Set([
  "download_click",
  "waitlist_submit",
  "install_guide_view",
  "faq_open",
]);

export function trackEvent(name, params = {}) {
  if (typeof window === "undefined" || !ALLOWED_EVENTS.has(name) || !window.gtag) {
    return;
  }
  window.gtag("event", name, params);
}
