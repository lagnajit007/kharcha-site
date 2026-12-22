export const CONFIG = {
  siteName: "Kharcha",
  siteUrl: "", // TODO_SITE_URL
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
  makerUrl: "", // TODO_MAKER_URL
  license: "", // TODO_LICENSE verify public LICENSE first
};
export const origin = CONFIG.siteUrl.replace(/\/$/, "");
export const download = CONFIG.apkUrl || CONFIG.releasesUrl;
