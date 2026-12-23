"use client";
import { useState, useEffect, createContext, useContext } from "react";
import { Download, Copy, Check } from "lucide-react";
import * as Tooltip from "@radix-ui/react-tooltip";
import { Button } from "./ui";
import { GithubMark } from "./github-mark";
import { CONFIG as c, download, origin, launch } from "@/content/config";
import { trackEvent } from "@/lib/analytics";
const Release = createContext({});
const cacheKey = "kharcha-release";
async function latest() {
  try {
    const hit = JSON.parse(sessionStorage.getItem(cacheKey));
    if (hit && Date.now() - hit.time < 600000) return hit.data;
  } catch {}
  const res = await fetch(
    "https://api.github.com/repos/lagnajit007/kharcha/releases/latest",
    { credentials: "omit", referrerPolicy: "no-referrer" },
  );
  if (!res.ok) return;
  const json = await res.json(),
    asset = json.assets?.find((a) => a.name === "Kharcha.apk");
  if (!asset || !json.tag_name) return;
  const data = {
    version: json.tag_name,
    beta: json.prerelease,
    apkSizeMb: asset.size > 0 ? (asset.size / 1048576).toFixed(1) : c.apkSizeMb,
    sha256: /^sha256:[a-f0-9]{64}$/i.test(asset.digest)
      ? asset.digest.slice(7)
      : c.sha256,
  };
  try {
    sessionStorage.setItem(
      cacheKey,
      JSON.stringify({ time: Date.now(), data }),
    );
  } catch {}
  return data;
}
export function ReleaseProvider({ children }) {
  const [data, set] = useState({
    version: c.version,
    sha256: c.sha256,
    apkSizeMb: c.apkSizeMb,
  });
  const [platform, detect] = useState("");
  useEffect(() => {
    detect(
      /iPhone|iPad|iPod/.test(navigator.userAgent) ||
        (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1)
        ? "ios"
        : /Android/i.test(navigator.userAgent)
          ? "android"
          : "desktop",
    );
    const el = document.querySelector("#download");
    if (!el) return;
    const observer = new IntersectionObserver((entries) => {
      if (entries[0].isIntersecting) {
        observer.disconnect();
        latest()
          .then((value) => {
            if (value) set(value);
          })
          .catch(() => {});
      }
    });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <Release.Provider value={{ ...data, platform }}>
      {children}
    </Release.Provider>
  );
}
export function Version() {
  const { version, beta } = useContext(Release);
  return version ? (
    <small>
      v{version.replace(/^v/i, "")}
      {beta ? " · Beta" : ""}
    </small>
  ) : null;
}
export function DownloadButton({ hero, navigation, ...props }) {
  const { platform } = useContext(Release);
  if (hero && platform === "ios")
    return (
      <div>
        Kharcha is Android only for now. Open this page on your Android phone.
        <CopyButton
          value={(origin || location.origin) + "/install/"}
          label="Copy link"
        />
      </div>
    );
  const source = hero ? "hero" : navigation ? "nav" : "card";
  const label = hero ? (
    <>
      <GithubMark />
      {launch.primary}
    </>
  ) : navigation ? (
    launch.primary
  ) : (
    <>
      <Download size={20} />
      <span>
        {launch.primary}
        <Version />
      </span>
    </>
  );
  if (c.launchState === "prelaunch") {
    return (
      <Button
        href="#waitlist"
        className={hero ? "apk-badge" : undefined}
        {...props}
      >
        {launch.primary}
      </Button>
    );
  }
  return (
    <Button
      href={download}
      className={hero ? "apk-badge" : undefined}
      onClick={() => trackEvent("download_click", { source })}
      {...(!c.apkUrl ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...props}
    >
      {label}
    </Button>
  );
}
export function CopyButton({ value, label = "Copy checksum" }) {
  const [state, set] = useState("");
  useEffect(() => {
    if (state === "Copied") {
      const id = setTimeout(() => set(""), 2000);
      return () => clearTimeout(id);
    }
  }, [state]);
  return (
    <Tooltip.Provider>
      <Tooltip.Root>
        <Tooltip.Trigger asChild>
          <button
            className="copy"
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(value);
                set("Copied");
              } catch {
                set("Select and copy");
                requestAnimationFrame(() =>
                  document.getElementById(label)?.select(),
                );
              }
            }}
          >
            {state === "Copied" ? <Check /> : <Copy />}
            <span aria-live="polite">{state || label}</span>
          </button>
        </Tooltip.Trigger>
        <Tooltip.Portal>
          <Tooltip.Content className="tip" sideOffset={6}>
            {label}
          </Tooltip.Content>
        </Tooltip.Portal>
      </Tooltip.Root>
      {state === "Select and copy" && (
        <input
          readOnly
          id={label}
          value={value}
          aria-label={label}
          onFocus={(e) => e.target.select()}
        />
      )}
    </Tooltip.Provider>
  );
}
export function Details({ children }) {
  const { platform, apkSizeMb, sha256 } = useContext(Release);
  return (
    <div className={"download-inner " + platform}>
      <div>
        <h3>
          Kharcha <Version />
        </h3>
        <p>
          {c.minAndroid}
          {apkSizeMb && " · " + apkSizeMb + " MB"}
        </p>
        <DownloadButton />
        {sha256 && (
          <div className="hash">
            SHA-256<code>{sha256}</code>
            <CopyButton value={sha256} />
          </div>
        )}
      </div>
      {children}
    </div>
  );
}
export function Email({ label }) {
  const [ready, set] = useState(false);
  useEffect(() => set(true), []);
  if (!c.contactEmail) return null;
  return ready ? (
    <a href={"mailto:" + c.contactEmail}>{label || c.contactEmail}</a>
  ) : (
    <a href={c.repoUrl + "/issues"}>Email via GitHub</a>
  );
}
