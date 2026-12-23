export const CONFIG = {
  siteName: "Kharcha",
  siteUrl: "https://kharcha-site-delta.vercel.app",
  launchState: "beta", // "beta" | "prelaunch" | "live"
  apkUrl:
    "https://github.com/lagnajit007/kharcha/releases/latest/download/Kharcha.apk",
  releasesUrl: "https://github.com/lagnajit007/kharcha/releases/latest",
  repoUrl: "https://github.com/lagnajit007/kharcha",
  version: "",
  apkSizeMb: "",
  sha256: "", // TODO_VERSION, TODO_APK_SIZE_MB, TODO_SHA256 if pinning a release
  minAndroid: "Android 8 or newer",
  contactEmail: ["lagnag123", "gmail.com"].join("@"),
  makerName: "Lagnajit Ghosh",
  makerUrl: "http://matterx.framer.website/",
  license: "", // TODO_LICENSE verify public LICENSE first
  waitlistEndpoint: process.env.NEXT_PUBLIC_WAITLIST_ENDPOINT || "",
  waitlistProvider: "Formspree", // Formspree endpoint configured via NEXT_PUBLIC_WAITLIST_ENDPOINT
  gaId: process.env.NEXT_PUBLIC_GA_ID || "",
};

export const LAUNCH_COPY = {
  beta: {
    chip: "Beta · 1.0 coming soon",
    primary: "Download beta APK",
    secondary: "Get notified for 1.0",
    showDownload: true,
    showWaitlist: true,
  },
  prelaunch: {
    chip: "Launching soon on Android",
    primary: "Get notified",
    secondary: "Read how it works",
    showDownload: false,
    showWaitlist: true,
  },
  live: {
    chip: "Free · Android",
    primary: "Download APK",
    secondary: "View on GitHub",
    showDownload: true,
    showWaitlist: false,
  },
};

export const launch = LAUNCH_COPY[CONFIG.launchState] || LAUNCH_COPY.beta;
export const origin = CONFIG.siteUrl.replace(/\/$/, "");
export const download = CONFIG.apkUrl || CONFIG.releasesUrl;
