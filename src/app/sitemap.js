import { origin } from "@/content/config";
export const dynamic = "force-static";
export default function sitemap() {
  return ["/", "/install/", "/releases/", "/privacy/"].map((path) => ({
    url: origin + path,
  }));
}
