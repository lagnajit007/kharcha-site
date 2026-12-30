"use client";
import { useState, useEffect } from "react";
import { Download, ShieldCheck, Calendar, Package } from "lucide-react";
import { CopyButton } from "@/components/release";
import { RELEASES, SIGNING_CERT_SHA256 } from "@/content/releases";
import { CONFIG } from "@/content/config";

const CACHE_KEY = "kharcha-releases-list";

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  } catch {
    return "";
  }
}

function sanitizeText(str = "") {
  return str
    .replace(/\u0007/g, "a")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "");
}

function parseBody(body = "") {
  const clean = sanitizeText(body).replace(/\r/g, "");
  const lines = clean.split("\n");
  const bullets = [];
  let summary = "";

  for (const raw of lines) {
    const line = raw.trim();
    if (!line) continue;
    if (/^[-*]\s+/.test(line)) {
      const text = line.replace(/^[-*]\s+/, "").replace(/\*\*/g, "").replace(/`/g, "");
      if (
        text.length > 10 &&
        !/^(Direct APK|Package ID|APK SHA-256|APK Size|Signing cert|scripts\/|apksigner\s|aapt2\s|npm run\s)/i.test(text)
      ) {
        bullets.push(text);
      }
    } else if (!summary && !line.startsWith("#")) {
      const text = line.replace(/\*\*/g, "").replace(/`/g, "");
      if (
        text &&
        !/^(Updating from|Download |Release Date:)/i.test(text)
      ) {
        summary = text;
      }
    }
  }

  return {
    summary: summary || "Android release update for Kharcha.",
    changes: bullets.slice(0, 8),
  };
}

function normalizeRelease(r, i) {
  const apk = r.assets?.find((a) => a.name === "Kharcha.apk");
  const body = r.body || "";
  const shaMatch =
    (apk?.digest && /^sha256:([a-f0-9]{64})$/i.exec(apk.digest)?.[1]) ||
    /SHA-256[^a-f0-9]{0,20}([a-f0-9]{64})/i.exec(body)?.[1] ||
    "";
  const vcMatch = /versionCode[`\s)]*(\d+)/i.exec(body);
  const { summary, changes } = parseBody(body);
  return {
    tag: r.tag_name,
    name: r.name || `Kharcha ${r.tag_name}`,
    versionCode: vcMatch ? Number(vcMatch[1]) : null,
    date: r.published_at ? formatDate(r.published_at) : "",
    sizeMb: apk?.size > 0 ? `${(apk.size / 1048576).toFixed(1)} MB` : "",
    sha256: shaMatch,
    latest: i === 0,
    summary,
    changes,
  };
}

export function ReleasesList() {
  const [releases, setReleases] = useState(RELEASES);

  useEffect(() => {
    let alive = true;
    async function refresh() {
      try {
        const hit = JSON.parse(sessionStorage.getItem(CACHE_KEY));
        if (hit && Date.now() - hit.time < 600000 && Array.isArray(hit.data) && hit.data.length) {
          if (alive) setReleases(hit.data);
          return;
        }
      } catch {}

      try {
        const res = await fetch(
          "https://api.github.com/repos/lagnajit007/kharcha/releases?per_page=10",
          { credentials: "omit", referrerPolicy: "no-referrer" },
        );
        if (!res.ok) return;
        const json = await res.json();
        if (!Array.isArray(json) || !json.length) return;
        const parsed = json.filter((r) => r.tag_name && !r.draft).map(normalizeRelease);
        if (!parsed.length) return;
        try {
          sessionStorage.setItem(CACHE_KEY, JSON.stringify({ time: Date.now(), data: parsed }));
        } catch {}
        if (alive) setReleases(parsed);
      } catch {
        // Silently keep the static snapshot when offline or rate-limited.
      }
    }
    refresh();
    return () => {
      alive = false;
    };
  }, []);

  return (
    <div className="release-list">
      {releases.map((rel) => {
        const apkUrl = `${CONFIG.repoUrl}/releases/download/${rel.tag}/Kharcha.apk`;
        return (
          <article key={rel.tag} className="release-card">
            <div className="release-top">
              <div>
                <div className="release-badges">
                  <span className="release-tag">{rel.tag}</span>
                  {rel.latest && <span className="release-latest">Latest</span>}
                </div>
                <h2>{rel.name}</h2>
                <div className="release-meta">
                  {rel.date && (
                    <span>
                      <Calendar size={14} /> {rel.date}
                    </span>
                  )}
                  {(rel.versionCode || rel.sizeMb) && (
                    <span>
                      <Package size={14} />
                      {rel.versionCode ? `versionCode ${rel.versionCode}` : ""}
                      {rel.versionCode && rel.sizeMb ? " · " : ""}
                      {rel.sizeMb}
                    </span>
                  )}
                </div>
              </div>
              <a
                href={apkUrl}
                className={"btn " + (rel.latest ? "primary" : "secondary")}
              >
                <Download size={16} /> Download APK
              </a>
            </div>

            <p className="release-summary">{rel.summary}</p>

            {rel.changes?.length > 0 && (
              <>
                <h3>What changed</h3>
                <ul className="release-changes">
                  {rel.changes.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </>
            )}

            <div className="release-verify">
              <div className="release-verify-title">
                <ShieldCheck size={16} /> Verification metadata
              </div>
              <div className="guide-hash-grid">
                {rel.sha256 && (
                  <div className="guide-hash-box">
                    <span className="guide-hash-label">APK SHA-256</span>
                    <code>{rel.sha256}</code>
                    <CopyButton
                      value={rel.sha256}
                      label={`Copy ${rel.tag} SHA-256`}
                    />
                  </div>
                )}
                <div className="guide-hash-box">
                  <span className="guide-hash-label">
                    Signing certificate SHA-256
                  </span>
                  <code>{SIGNING_CERT_SHA256}</code>
                  <span className="release-same-key">
                    Same key across all releases — safe to update in place
                  </span>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
