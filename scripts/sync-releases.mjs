import fs from "node:fs";
import path from "node:path";

const REPO = "lagnajit007/kharcha";
const OUT_FILE = path.resolve("src/content/releases.js");
const SIGNING_CERT_SHA256 =
  "abd702fcfb931c020a1f3bae91f65d575c1f8b6332155fb9192eca21a2ce06b9";

function formatDate(iso) {
  try {
    return new Date(iso).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
      timeZone: "Asia/Kolkata",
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
  const lines = sanitizeText(body).replace(/\r/g, "").split("\n");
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

function normalizeRelease(r, latestTag) {
  const apk = r.assets?.find((a) => a.name === "Kharcha.apk" || /\.apk$/i.test(a.name));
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
    prerelease: Boolean(r.prerelease),
    latest: r.tag_name === latestTag,
    summary,
    changes,
  };
}

async function main() {
  const headers = { Accept: "application/vnd.github+json" };
  if (process.env.GITHUB_TOKEN) {
    headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }
  let json;
  try {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=10`, {
      headers,
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.warn(`[sync-releases] GitHub API returned ${res.status}; keeping existing ${OUT_FILE}.`);
      return;
    }
    json = await res.json();
  } catch (err) {
    console.warn(`[sync-releases] Offline or timed out (${err?.message ?? err}); keeping existing ${OUT_FILE}.`);
    return;
  }

  const published = Array.isArray(json) ? json.filter((r) => r.tag_name && !r.draft) : [];
  if (!published.length) {
    console.warn("[sync-releases] No published releases returned; keeping existing file.");
    return;
  }

  // Prefer the latest stable release as primary; fall back to the newest release if only prereleases exist.
  const latestStable = published.find((r) => !r.prerelease) ?? published[0];
  const releases = published.map((r) => normalizeRelease(r, latestStable.tag_name));

  const content = `export const SIGNING_CERT_SHA256 =\n  ${JSON.stringify(SIGNING_CERT_SHA256)};\n\nexport const RELEASES = ${JSON.stringify(releases, null, 2)};\n`;
  fs.writeFileSync(OUT_FILE, content, "utf8");
  console.log(`[sync-releases] Synced ${releases.length} releases (latest: ${latestStable.tag_name}).`);
}

await main();
